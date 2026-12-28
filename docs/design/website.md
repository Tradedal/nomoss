# Nomoss website

The private website serves the documentation directory at `/` and `/docs`. The [reference catalog](../../website/src/references.ts) reads the repository documentation directly. Each document supplies its own title through its first top-level heading.

## Author a guide

Add a Markdown file under `website/guides/`. Use a URL-friendly file name. For example, `deployment.md` appears at `/docs/deployment`. Supply a title and description in the Markdown frontmatter. The directory and sidebar use the title.

```md
---
title: Preview a deployment
description: Inspect the changes Nomoss proposes before you deploy a stack.
---
# Preview a deployment
```

## Organize navigation

Edit `navigation` in the [site settings](../../website/content/site.json). Each section has a title and a list of paths. The first section that matches the page URL or a parent path owns the link. Place a specific path such as `/docs/packages/cms` before the broader `/docs/packages` group. The directory and sidebar follow section order and omit empty groups.

To move a page ahead of other links in its section, give its entry under `pages` a numeric `order`. Lower numbers come first. Pages without an order follow the numbered pages. The next link in each guide follows that same order.

## Edit page metadata

The [site settings](../../website/content/site.json) supply the site name, directory title, description and social image text. Repository documents use their first top-level heading and first paragraph by default. To override a title or description for search and sharing, add an entry under `pages` keyed by the page path, such as `/docs/packages/cms`. The CMS validates the settings. The build rejects unknown paths.

Both directory URLs use `/docs` as the canonical address. Local previews and default builds request no indexing. To build an indexable site, set `VITE_SITE_ORIGIN` to the public HTTPS origin and `VITE_INDEXABLE` to `true` before the build. The sitemap includes the directory and guides. Source listings stay out of the index.

## Run locally

Use Node.js 24 or later and Yarn 4.17.1 from the repository root. Run `yarn install --immutable`, then `yarn workspace @nomoss/website dev`. Open the local URL that Vite prints.

Run `yarn check:website` to check CMS types, generate the theme, check website types and render static pages. Run `yarn workspace @nomoss/website preview` to inspect the result.

## Serve the static build from S3 through CloudFront

Upload the contents of `website/dist/` with their relative paths and media types. The [media imports](../../website/src/media.ts) give images the same hashed filenames in the HTML and the client build. Publish the new files under `assets/` before the HTML that refers to them. Keep earlier assets available while cached pages still link to them. Use long cache lifetimes for hashed files and revalidate HTML when a release changes.

Set the distribution's default root object to `index.html`. For extensionless paths under `/docs` and `/source`, use a CloudFront viewer request rewrite that appends `.html` before the request reaches S3. For example, `/docs/guides/overview` maps to `docs/guides/overview.html`. Keep asset paths, `robots.txt` and `sitemap.xml` intact. Configure missing pages to return `404.html` with status 404. The Vite preview handles extensionless paths locally.
