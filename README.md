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
2. Link back to `/` from the article.
3. Add the article to the appropriate topic in `site/index.html`. For a new topic, use an existing topic section as a template and add a matching link under Browse by topic.
4. Preview the dashboard and the article locally before pushing.

## Deploy

The repository’s Pages source is GitHub Actions. The workflow publishes the contents of `site/` on pushes to `main` and can also be run manually from the Actions tab.
