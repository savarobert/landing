# robertsava.com

Astro generates the homepage, blog, and RSS feed for [robertsava.com](https://robertsava.com).

## Local development

Use Node.js 24 to match GitHub Actions.

```sh
npm ci
npm run dev
```

Run `npm test`, `npm run lint`, and `npm run build` before publishing. Use `npm run preview` to inspect the generated site in `dist/`.

## Write a post

Create a Markdown file such as `src/content/blog/first-post.md`. The filename becomes the URL at `/blog/first-post/`.

```markdown
---
title: My first post
description: A short summary for the archive and feed.
date: 2026-01-15
tags: [web, development]
draft: true
---

Write the article here.
```

Set `draft: false` to publish. A future date keeps the post out of the site until a build runs on or after that date. To trigger a build without a commit, run **Deploy site** in GitHub Actions.

The homepage shows the three newest published posts. The full archive is at `/blog/` and the RSS feed is at `/blog/feed.xml`.

## List a project

Add a file such as `src/content/projects/example.md`.

```markdown
---
title: Example project
href: https://example.com/
description: What the project does and who it helps.
published: false
---
```

Set `published: true` to include it on the homepage. Empty project and blog sections stay hidden. Publication flags affect the generated site only. Keep private drafts and project details out of the repository.

## Deployment

Pushing to `main` runs the [deployment workflow](.github/workflows/deploy.yml). It builds the static site and publishes `dist/` to the `gh-pages` branch, preserving the existing custom domain. Keep `CNAME` out of `public/` and `dist/`.

## Asset caching

GitHub Pages serves the site behind Cloudflare. GitHub Pages does not support a custom `_headers` file, so browser caching for generated assets is configured in Cloudflare.

The [response header rule](cloudflare/immutable-assets-rule.json) sets `Cache-Control` to `public, max-age=31536000, immutable` for successful `/assets/` responses on `robertsava.com`. HTML, feeds, redirects, and error responses retain their existing policy. A response header transform changes the browser policy without changing Cloudflare's edge cache TTL.

To activate the rule in the Cloudflare dashboard, open the `robertsava.com` zone, choose **Rules → Transform Rules → Modify Response Header**, and create a rule using the JSON file's expression. Add a **Set static** header operation for `Cache-Control` with the value above, then deploy it. Place it after any other rule that modifies `Cache-Control` so this policy takes precedence for `/assets/`.

For API deployment, add the JSON object as a rule in the zone's `http_response_headers_transform` ruleset. Preserve the rules already in that ruleset. See [Cloudflare's response header rule API documentation](https://developers.cloudflare.com/rules/transform/response-header-modification/create-api/).

`npm run build` checks that all files in `dist/assets/` have fingerprinted names and rejects `public/assets/`, whose files would be copied without fingerprinting. Keep `build.assets` set to `assets`, import cacheable files from `src/`, and leave files with stable URLs outside this directory. The shared stylesheet is inlined to remove its render-blocking request while fonts and images retain fingerprinted URLs.

After deploying the site and activating the Cloudflare rule, request a current `/assets/` font or image URL with `curl -I` and confirm `Cache-Control: public, max-age=31536000, immutable`. Also check `/` and a nonexistent `/assets/` URL to confirm they do not receive the immutable policy.
