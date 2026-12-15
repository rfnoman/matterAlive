# Matter Alive interactive site: how to make a page

The same system as Schematic Alive's site: each page lays out the pieces of one video's idea in a tray; the visitor drags them into place, presses **Run**, and the drawing animates **in sync with the narrated YouTube Short** embedded beside it. Full how-to: the `matter-alive-site` skill and Schematic Alive's README (`../../how things work/site/README.md`, page anatomy, data sources, testing).

- `site_data.py`: everything about this site (name, domain, channel, nouns, filter groups `CATEGORIES`, each page's group `CATEGORY`, each video's publish time `RELEASES`, GMT+6).
- `seo.py`: search descriptions (`DESC`) and long-video links (`LONG`, `FULL`).
- Shared kit, identical on all three sites, don't edit here alone: `build_index.py`, `assets/engine.js`, `assets/style.css`, `assets/home.css`, `assets/catalog.js`.
- `python3 build_index.py` writes `index.html`, the nav on every page, `sitemap.xml`, `robots.txt`, each page's search block, `og.jpg` share images and `worker.js` (keeps a page closed until its video's release time). Don't edit those by hand.
- Brand: `assets/logo.png` (channel icon), `assets/logo-sketch.png` (wordmark, made with the Remotion `Wordmark` composition in `tools/remotion`).
- Local server: `python3 -m http.server 8644 --directory site`.
- Deploy: GitHub `rfnoman/matterAlive` → Cloudflare Worker "matteralive" → matteralive.com (not connected yet: see the skill, "Going live").
