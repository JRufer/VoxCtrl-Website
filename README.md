# voxctrl Website

Marketing and documentation website for [voxctrl](https://github.com/jrufer/voxctrl) — a programmable voice broker for Linux.

Built with PHP includes for shared layout, with separate pages for the landing/marketing section and a full documentation section covering quickstart, installation, configuration, integrations, and architecture.

## Structure

```
index.php              # Landing page
includes/              # Shared PHP partials (head, nav, footer, docs sidebar)
docs/                  # Documentation pages (14 pages)
js/                    # landing.js, docs.js
css/                   # Stylesheets
assets/                # Images, GIFs, favicon
```

## Local development

Requires a PHP server:

```bash
php -S localhost:8000
```

Then open [http://localhost:8000](http://localhost:8000).

## SEO, crawlers and accessibility

- `voxctrl/sitemap.xml` lists the landing page and every docs page. Add a `<url>` entry when a docs page is added, and bump `<lastmod>` when a page changes.
- `voxctrl/llms.txt` is the plain-text index for AI agents (https://llmstxt.org/). Keep its version line and feature list in step with releases.
- `robots.txt` in this repository's root is meant for `https://jrufer.com/robots.txt`. Crawlers ignore a robots.txt anywhere but the domain root, so it has to be uploaded there (or its `Sitemap:` line merged into the root site's own file).
- Each page carries a canonical URL, Open Graph and Twitter tags, and JSON-LD. On a release, update `softwareVersion` and `datePublished` in the JSON-LD block in `voxctrl/index.html` along with the visible version numbers.
- `voxctrl/assets/og-image.png` (1200×630) is the social sharing card for every page.
- Accessibility baseline: skip link, landmarks, one `h1` per page with no skipped heading levels, labelled controls, keyboard-operable tabs, and text colours at WCAG AA contrast. Keep to it when adding sections.
