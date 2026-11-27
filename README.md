# AIvise and Sage Cai’s technology blog

This repository hosts the AIvise site at `/` and Sage Cai’s personal blog at `/blog/`.

## Develop locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` to check the React and TypeScript code. Run `npm run build` to generate `dist/`, and `npm run preview` to serve that build locally.

## Add an article

1. Create `blog/<article-slug>/index.html` with the complete article HTML. Vite discovers article directories automatically.
2. Keep styles and scripts in the HTML if the article is self-contained. Put any accompanying files under `public/blog/<article-slug>/` and reference them by their public URLs, such as `/blog/<article-slug>/diagram.webp`.
3. Add a card to the appropriate topic in `blog/index.html`. For a new topic, add a heading and a matching link in the Topics list.
4. Link back to `/blog/` from the article. Open the article directly in the production preview after building.

## Publish to GitHub Pages

In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The Pages workflow checks the code, builds it, and deploys `dist/` on pushes to `main`. You can also run the workflow manually on `main`.

The build creates HTML entry points for the existing AIvise routes, the blog dashboard, and each article. A direct visit or refresh works on GitHub Pages for these routes without a server rewrite.
