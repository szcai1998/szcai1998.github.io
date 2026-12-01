#!/usr/bin/env python3
"""Generate or check the static blog's discovery files and validate local navigation."""

import argparse
from dataclasses import dataclass
from datetime import date, datetime, time, timezone
from email.utils import format_datetime
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree as ET


SITE = Path(__file__).resolve().parents[1] / "site"
ORIGIN = "https://szcai1998.github.io"
HOSTNAME = urlsplit(ORIGIN).hostname
ATOM = "http://www.w3.org/2005/Atom"
DISCOVERY = {SITE / "feed.xml", SITE / "sitemap.xml"}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        route = path.relative_to(SITE).as_posix().removesuffix("index.html")
        self.url = f"{ORIGIN}/{route}"
        self.ids = set()
        self.links = []
        self.meta = {}
        self.canonicals = []
        self.feeds = []
        self.times = []
        self.cards = []
        self.structured_data = []
        self.card = None
        self.json_parts = None
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for key in ("href", "src"):
            if attrs.get(key):
                self.links.append(attrs[key])
        if tag in {"img", "source"} and attrs.get("srcset"):
            self.links.extend(candidate.split()[0] for candidate in attrs["srcset"].split(",") if candidate.strip())

        if tag == "meta" and attrs.get("content"):
            self.meta[attrs.get("property") or attrs.get("name")] = attrs["content"]
        if tag == "link":
            rel = (attrs.get("rel") or "").split()
            if "canonical" in rel:
                self.canonicals.append(attrs.get("href"))
            if "alternate" in rel and attrs.get("type") == "application/rss+xml":
                self.feeds.append(attrs.get("href"))

        if tag == "article":
            self.card = ([], [])
        if tag == "time" and attrs.get("datetime"):
            self.times.append(attrs["datetime"])
            if self.card is not None:
                self.card[1].append(attrs["datetime"])
        if tag == "a" and self.card is not None and attrs.get("href"):
            self.card[0].append(urljoin(self.url, attrs["href"]))
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.json_parts = []

    def handle_data(self, data):
        if self.json_parts is not None:
            self.json_parts.append(data)

    def handle_endtag(self, tag):
        if tag == "article" and self.card is not None:
            self.cards.append(self.card)
            self.card = None
        if tag == "script" and self.json_parts is not None:
            self.structured_data.append(json.loads("".join(self.json_parts)))
            self.json_parts = None


@dataclass(frozen=True)
class Essay:
    url: str
    title: str
    description: str
    published: date
    modified: date


def read_essay(page):
    entries = [data for data in page.structured_data
               if isinstance(data, dict) and data.get("@type") in {"Article", "BlogPosting"}]
    if len(entries) != 1:
        raise ValueError(f"{page.path.name} at {page.url} needs one Article JSON-LD entry")
    data = entries[0]
    return Essay(
        page.url, data["headline"], data["description"],
        date.fromisoformat(data["datePublished"]), date.fromisoformat(data["dateModified"]),
    )


def page_issues(pages, homepage, article_pages, essays):
    known_urls = {essay.url for essay in essays}
    archive = [(href, times) for links, times in homepage.cards if times for href in links if href in known_urls]
    expected_archive = [(essay.url, [essay.published.isoformat(), essay.modified.isoformat()]) for essay in essays]
    if archive != expected_archive:
        yield "Homepage archive must list every essay in publication order with matching dates"

    for page, essay in zip(article_pages, essays):
        dates = [essay.published.isoformat(), essay.modified.isoformat()]
        if page.times != dates or page.meta.get("article:published_time") != dates[0] or page.meta.get("article:modified_time") != dates[1]:
            yield f"{page.url}: visible and structured dates disagree"
        if essay.modified < essay.published:
            yield f"{page.url}: revision date precedes publication"

    for page in [homepage, *article_pages]:
        if page.canonicals != [page.url] or page.meta.get("og:url") != page.url:
            yield f"{page.url}: canonical and preview URLs must match the published route"
        if not page.meta.get("og:image"):
            yield f"{page.url}: missing preview image"
        else:
            page.links.append(page.meta["og:image"])
        if page.feeds != ["/feed.xml"]:
            yield f"{page.url}: RSS autodiscovery must point to /feed.xml"

    redirect = pages[SITE / "blog/index.html"]
    if redirect.canonicals != [homepage.url]:
        yield "/blog/ must identify the homepage as its canonical destination"

    for page in pages.values():
        for href in dict.fromkeys(page.links):
            url = urlsplit(urljoin(page.url, href))
            if url.scheme not in {"https", "http"} or url.hostname != HOSTNAME:
                continue
            target = SITE / unquote(url.path).lstrip("/")
            if target.is_dir():
                target /= "index.html"
            if not target.is_file() and target not in DISCOVERY:
                yield f"{page.url}: missing local target {href}"
            if url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
                yield f"{page.url}: missing fragment {href}"


def xml(root):
    ET.indent(root)
    return ET.tostring(root, encoding="utf-8", xml_declaration=True) + b"\n"


def rss_date(value):
    return format_datetime(datetime.combine(value, time(), timezone.utc), usegmt=True)


def discovery_files(homepage, essays):
    latest = max(essay.modified for essay in essays)
    ET.register_namespace("atom", ATOM)
    feed = ET.Element("rss", version="2.0")
    channel = ET.SubElement(feed, "channel")
    ET.SubElement(channel, "title").text = "Sage Cai’s Technology Blog"
    ET.SubElement(channel, "link").text = homepage.url
    ET.SubElement(channel, "description").text = homepage.meta["description"]
    ET.SubElement(channel, "language").text = "en"
    ET.SubElement(channel, "lastBuildDate").text = rss_date(latest)
    ET.SubElement(channel, f"{{{ATOM}}}link", href=f"{ORIGIN}/feed.xml", rel="self", type="application/rss+xml")
    for essay in essays:
        item = ET.SubElement(channel, "item")
        ET.SubElement(item, "title").text = essay.title
        ET.SubElement(item, "link").text = essay.url
        ET.SubElement(item, "guid", isPermaLink="true").text = essay.url
        ET.SubElement(item, "description").text = essay.description
        ET.SubElement(item, "pubDate").text = rss_date(essay.published)

    sitemap = ET.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
    for url, modified in [(homepage.url, latest), *((essay.url, essay.modified) for essay in essays)]:
        entry = ET.SubElement(sitemap, "url")
        ET.SubElement(entry, "loc").text = url
        ET.SubElement(entry, "lastmod").text = modified.isoformat()
    return {"feed.xml": xml(feed), "sitemap.xml": xml(sitemap)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="validate without writing files")
    args = parser.parse_args()
    pages = {path: Page(path) for path in sorted(SITE.rglob("index.html"))}
    homepage = pages[SITE / "index.html"]
    article_paths = sorted(SITE.glob("blog/*/index.html"))
    pairs = sorted(
        ((pages[path], read_essay(pages[path])) for path in article_paths),
        key=lambda pair: (pair[1].published, pair[1].url),
        reverse=True,
    )
    article_pages, essays = zip(*pairs)
    issues = list(page_issues(pages, homepage, article_pages, essays))
    outputs = discovery_files(homepage, essays)
    if args.check:
        issues.extend(f"site/{name} is stale. Run python3 scripts/publishing.py." for name, content in outputs.items()
                      if not (SITE / name).is_file() or (SITE / name).read_bytes() != content)
    if issues:
        parser.exit(1, "\n".join(issues) + "\n")
    if not args.check:
        for name, content in outputs.items():
            (SITE / name).write_bytes(content)
    print(f"Checked {len(essays)} essays, local links, and {', '.join(outputs)}.")


if __name__ == "__main__":
    main()
