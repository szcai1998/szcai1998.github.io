# Sage Cai’s technology blog

Sage Cai’s personal technology blog is published at [szcai1998.github.io](https://szcai1998.github.io/). The homepage links to [Centaur Academy](https://centauracademy.nl/).

## Preview locally

From the repository root, serve the static HTML with Python 3:

```sh
python3 -m http.server 8000 --directory site
```

Open `http://localhost:8000/` to see the dashboard. The original `/blog/` URL redirects to the homepage. Articles keep their URLs under `/blog/`.

## Add an article

1. Put the article HTML at `site/blog/<slug>/index.html`. Save any supporting files in the same directory.
2. Follow an existing article header for the shared spacetime background and the responsive cover image. Link back to `/` from the article. Open with the topic or a concrete example. Put source counts, selection notes, and other research details alongside the references.
3. Add the article to the appropriate topic in `site/index.html`. For a new topic, use an existing topic section as a template and add a matching link under Browse by topic.
4. Set the article’s canonical URL, preview metadata, and RSS autodiscovery link. Keep the publication and revision dates consistent in the article metadata, masthead, and homepage card.
5. Run `python3 scripts/publishing.py` to update the RSS feed and sitemap. Commit both generated files with the article.
6. Preview the dashboard and article locally, then run `python3 scripts/publishing.py --check` before pushing.

## Edit prose with Humanizer

The Humanizer skill is in `.agents/skills/humanizer/`. Ask Codex to use `$humanizer` on a draft or selected passage. Include a sample of your writing if you want it to match your voice.

The project uses [blader/humanizer 4.0.0](https://github.com/blader/humanizer/tree/a32f24407364c74c812b43c15926d638bee1e072) under the MIT license.

## Writing resources

- [Technical blog research](docs/technical-blog-research.md) collects examples from Alammar, Weng, Distill, Karpathy, and others, with exercises to try.
- [Editorial guide](docs/editorial-guide.md) covers planning, editing, and checking an essay for this series.

## Deploy

The repository’s Pages source is GitHub Actions. The workflow publishes the contents of `site/` on pushes to `main` and can also be run manually from the Actions tab.

The publishing check runs on pull requests and before a Pages deployment. It catches stale discovery files, mismatched dates, and broken local links. The RSS feed and sitemap are served at `/feed.xml` and `/sitemap.xml`.
