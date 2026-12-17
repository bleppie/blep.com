# blep.com

Brian Knep's website, built with [Astro](https://astro.build) and hosted on GitHub Pages.
Every push to `main` rebuilds and publishes the site automatically
(see `.github/workflows/deploy.yml`).

## Where things are

```
src/content/pages/            ← all the content; the folder path is the URL
  home/index.md               ← home page slideshow + section blurbs
  about/index.md              ← /about/
  works/index.md              ← /works/ (the Artwork grid)
  works/traces/index.md       ← /works/traces/ (a series)
  works/traces/namaste/       ← /works/traces/namaste/
    index.md                  ←   its text and media list
    Worms-01.jpg              ←   its images, right next to it
public/files/                 ← PDFs and animated GIFs, served as-is
src/pages/[...slug].astro     ← the page layout (title, text, pictures)
src/components/               ← the picture/video and grid pieces it uses
src/styles/site.css           ← the look: colors, fonts, sizes at the top
```

## Editing a work

A work's `index.md` looks like this:

```markdown
---
slug: "works/traces/namaste"     # must match the folder path
title: "Namaste"
order: 10                        # position among its siblings (lower = earlier)
media: "digital prints mounted in lightboxes"
year: 2009
thumb: "./Worms-01.jpg"          # picture used in the series / Artwork grid
content:                         # the pictures and videos, top to bottom
  - image: "./Worms-01.jpg"      # the first one is shown large
  - image: "./Worms-02.jpg"      # the rest are shown two per row
  - image: "./Namaste-Feldman.jpg"
    caption: "Installed at Ronald Feldman Fine Arts, NY"   # optional, not shown; describes the picture for screen readers
  - vimeo: "13525868"            # or  - youtube: "bDNQlq_-6v4"
  - gif: "/files/animation.gif"  # animated GIFs live in public/files/
---

The text shown above the pictures, in Markdown.
*Italics*, **bold**, [links](/works/traces/).
```

A **series** page (a folder with works inside it) is written the same way, but
usually has just one item under `content:` (shown large); its works appear
underneath, two per row, automatically.

In the two-per-row grids, pictures are cropped to the same shape so rows line up.
The shapes are set at the top of `src/styles/site.css`.

## Changing the look

All the colors, fonts, and sizes are in the **SETTINGS** block at the top of
`src/styles/site.css`, each with a comment saying what it does. Change a value,
save, and the preview updates. A few alternative color sets are listed just
below it to paste in.

Images can be full-size originals; the build makes small, fast versions automatically.
If you misspell a field or reference an image that isn't there, the build fails
with a message telling you which file — nothing broken gets published.

## Adding a work

1. Copy an existing work's folder, e.g. `works/traces/namaste/` → `works/traces/new-piece/`.
2. Change `slug` to `works/traces/new-piece`, update the text, drop in the images.
3. Set `order` to place it among its siblings. It appears in the series grid and
   in the Prev/Next links automatically.

A folder that has sub-folders is a series: its page shows a grid of its works.

## Previewing changes without publishing (Codespaces)

1. On the repo page: **Code → Codespaces → Create codespace on main**
   (later: **Code → Codespaces →** pick the existing one to reopen it).
2. Wait a minute while it installs. A **Site preview** pane opens beside the editor.
   (If it doesn't: open the **Ports** tab at the bottom and click the globe next to 4321.)
3. Edit files on the left; the preview updates when you save (auto-save is on).
4. To publish: **Source Control** panel (left sidebar) → type a short message →
   **Commit**, then **Sync/Push**. The live site updates a few minutes later.
5. Close the browser tab when you're done; the codespace stops itself when idle.

## Working locally

```sh
npm install
npm run dev        # live preview at http://localhost:4321
npm run build      # the finished site goes to dist/
```

## Publishing

Every push to `main` builds and publishes the site (Actions tab shows progress).
Until www.blep.com points here it's served at https://bleppie.github.io/blep.com/ —
the build detects this and adjusts all links automatically.

To switch www.blep.com over, see "Pointing www.blep.com at GitHub Pages" below.

## Pointing www.blep.com at GitHub Pages

1. At your DNS provider, set these records:
   - `www` — **CNAME** → `bleppie.github.io`
   - `@` (bare blep.com) — **A** records → `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - optional IPv6 `@` **AAAA** → `2606:50c0:8000::153`, `2606:50c0:8001::153`,
     `2606:50c0:8002::153`, `2606:50c0:8003::153`
2. Repo **Settings → Pages → Custom domain**: enter `www.blep.com`, Save.
   GitHub checks DNS, then issues an HTTPS certificate (minutes to an hour).
3. Tick **Enforce HTTPS** once it's offered.
4. Re-run the latest deploy (Actions → Deploy to GitHub Pages → Re-run) so the
   links drop the `/blep.com` prefix.
