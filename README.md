# Follow the Rabbit Studio — workshop landing page

A single-file, dependency-free landing page for Follow the Rabbit Studio's hands-on AI
workshops. Built to be hosted on GitHub Pages.

## What's here

- `index.html` — the entire site (HTML + CSS + JS inline, no build step)
- `.nojekyll` — tells GitHub Pages to serve files as-is

## Editing

Open `index.html` and search for the marker `[EDIT]` to find everything you should
customise before sharing widely:

- Coach names, roles, bios, photos and credential chips
- Contact email address (currently `hello@followtherabbit.studio`)
- Any specific claims you want to add or soften

No tooling required — edit, save, commit, push. GitHub Pages redeploys automatically.

## Local preview

Just open `index.html` in a browser, or run any static server, e.g.:

```bash
python -m http.server 8000
```

then visit <http://localhost:8000>.
