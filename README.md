# 🌐 My GitHub Pages Site

Welcome to my GitHub Pages website! This project hosts a static site built with HTML and CSS, bundled with webpack, and deployed automatically via GitHub Actions.

## 🚀 Live Site

Check it out here:
👉 https://DuncanChestnut.github.io/

---

## 📁 Project Structure

```
.
├── public/               # Static site source (HTML, CSS, assets)
│   ├── index.html
│   ├── *.html
│   └── assets/
├── src/client/           # Webpack configs + JS entry point
│   ├── main.js           # JS entry point (empty for now — future home of Three.js)
│   ├── webpack.dev.js
│   └── webpack.prod.js
├── .devcontainer/        # Dev container definition (Node 20)
├── .github/workflows/    # CI: auto-deploys on push to master
└── dist/                 # Build output (generated, git-ignored)
```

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