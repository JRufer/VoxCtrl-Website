# voxctrl Website

Marketing and documentation website for [voxctrl](https://github.com/jrufer/voxctrl) — a programmable voice broker for Linux.

Plain static HTML, CSS and JS: a landing page and a documentation section covering quickstart, installation, configuration, integrations, and architecture.

Live at **https://voxctrl.com/**. Hostinger deploys the `main` branch to the
site's document root on every push (Git auto-deployment on the voxctrl.com
website in hPanel), so the repository root *is* the web root. Links between
pages are root-relative (`/docs/...`, `/assets/...`).

The site used to live at `jrufer.com/voxctrl/`; that path now redirects here.
`.htaccess` also redirects any old `/voxctrl/...` path on this domain and hides
the repository's own Markdown files.

The account pages (sign-in, plans) are not part of this site: they are served
by the hosted service at `https://cloud.voxctrl.com/account`.

## Structure

```
index.html             # Home: what VoxCtrl is, the three ways in, what's new
features.html          # Dictation, commands, agent, overlays, voices, setup + Settings screenshots
keys.html              # VoxCtrl Keys for Android (keeps the phone demo: css/keys.css, js/keys-demo.js)
vox-ai.html            # Vox AI beta: what it does, what is protected today and what is not yet
server.html            # voxctrl-server
download.html          # Per-platform install, Windows beta notes, requirements
commands.html          # Voice command library. Generated: python3 scripts/build-commands.py ../VoxCtrl (search: js/commands.js)
releases.html          # Release summary and timeline
privacy.html           # Privacy model
docs/                  # Documentation pages (own stylesheets: base, components, docs, responsive)
css/site.css           # The one stylesheet for the pages above, written mobile first
js/site.js             # Menu drawer, screenshot viewers, overlay clips, hero example, pause control, copy buttons, old #anchor redirects
js/transition.js       # Loaded in <head>: picks the slide direction for page-to-page transitions
images/app/            # App screenshots, each at 1600 px and 800 px (-800.webp)
assets/                # Icons, overlay clips and posters, Keys demo audio
sitemap.xml, llms.txt, robots.txt, site.webmanifest
```

The pages share a header and footer that are repeated in each file: change all eight together, then rebuild `commands.html`.
The site used to be one long page; `js/site.js` sends old links such as `/#keys` or `/#install`
to the page that now holds that section.

## Local development

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## SEO, crawlers and accessibility

- `sitemap.xml` lists every page and every docs page. Add a `<url>` entry when a docs page is added, and bump `<lastmod>` when a page changes.
- `llms.txt` is the plain-text index for AI agents (https://llmstxt.org/). Keep its version line and feature list in step with releases.
- `robots.txt` is served at `https://voxctrl.com/robots.txt` and points crawlers at the sitemap.
- Each page carries a canonical URL, Open Graph and Twitter tags, and JSON-LD. On a release, update `softwareVersion` and `datePublished` in the JSON-LD block in `index.html` along with the visible version numbers (header badge and footer line on every page, Download page title).
- `assets/og-image.png` (1200×630) is the social sharing card for every page.
- Accessibility baseline: skip link, landmarks, one `h1` per page with no skipped heading levels, labelled controls, keyboard-operable tabs, and text colours at WCAG AA contrast. Keep to it when adding sections.
