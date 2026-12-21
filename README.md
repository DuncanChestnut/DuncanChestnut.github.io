# 🌐 My GitHub Pages Site

Welcome to my GitHub Pages website! This project hosts a static site built with HTML and CSS, bundled with webpack, and deployed automatically via GitHub Actions.

## 🚀 Live Site

Check it out here:
👉 https://DuncanChestnut.github.io/

---

## 📁 Project Structure

```
.
├── src/
│   ├── partials/            # Reusable HTML fragments (navbar, header, footer, head, github icon)
│   ├── templates/           # One thin template per page (front matter + content)
│   ├── build-templates.js   # Compiles templates + partials into public/*.html
│   └── client/              # Webpack configs + JS entry point
│       ├── main.js          # JS entry point (empty for now — future home of Three.js)
│       ├── webpack.dev.js
│       └── webpack.prod.js
├── public/                  # Generated HTML + static assets (HTML is git-ignored)
│   ├── *.html               # Compiled output of src/templates/
│   └── assets/              # CSS, images, favicons (tracked in git)
├── .devcontainer/           # Dev container definition (Node 20)
├── .github/workflows/       # CI: auto-deploys on push to master
└── dist/                    # Build output (generated, git-ignored)
```

---

## 🧩 Templating

Pages are authored as thin templates in `src/templates/` and compiled into
`public/*.html` by `src/build-templates.js` (runs automatically via the
`predev`/`prebuild` npm hooks — you never need to run it manually).

Each template starts with a front matter block that drives the shared
partials:

```html
---
title: Home                      # <title> and og:title suffix
bannerTitle: Duncan Chestnut     # Banner <h1> (defaults to title)
subtitle: Computer Science & ... # Banner <h2>
description: ...                 # Meta description + og/twitter description
active: index                    # Which nav link gets class="active"
header: home                     # Optional: adds the "home" header modifier class
---
{{> head}}
{{> navbar}}
{{> header}}

    <div class="content-container">
        <!-- page content -->
    </div>

{{> footer}}
```

Shared fragments live in `src/partials/` and are included with
`{{> partial-name}}` syntax. To add a page: create a template in
`src/templates/`, add it to the navbar partial, and rebuild.

> **Note:** `public/*.html` files are generated artifacts and git-ignored.
> Edit `src/templates/` instead — changes there survive rebuilds.

---

## 🛠 Development

The **dev container is the canonical development environment** (Node 20, npm 10). Open the repo in VS Code with the Dev Containers extension, or run `npm install` on any machine with Node >= 20 (see `engines` in `package.json`).

> **Note on toolchains:** dependency changes are best made inside the dev container. Running `npm install` with a different npm version on the host can churn `package-lock.json` and create noisy diffs.

### Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Webpack dev server on http://localhost:3000, serving `public/` directly with hot reload for JS |
| `npm run build` | Production build into `dist/client` |
| `npm run deploy` | Build and publish `dist/client` to the `gh-pages` branch (manual alternative to CI) |

---

## 🌍 Deployment

The site is served from the **`gh-pages` branch**. Pushing to `master` triggers the GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds the site with Node 20 and publishes `dist/client` to `gh-pages` automatically.

---

## 🔮 Adding 3D Elements (Future)

The webpack pipeline is ready for Three.js whenever it's needed:

1. `npm install three`
2. Add code to `src/client/main.js` (e.g. `import * as THREE from 'three'`)
3. Add `<script src="bundle.js"></script>` to the pages that need it

---

## 🙌 Credits

Some features or ideas in this project were inspired by or adapted from:

* [Ray Nieport](https://raynieport.github.io/)
  Thanks to my friend for sharing their work and inspiration!
    - assets/img/hardware.jpg
    - assets/img/hdd.jpg