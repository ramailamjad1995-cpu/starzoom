# Starzoom Racing League

A colourful space racer for kids and families: 50 tracks across 5 worlds, a 3D garage,
paint jobs, upgrades, daily gifts and missions. (Moving from the old candy look to a space-age
star fighter look; see `art/PROMPTS.md`.) One HTML file, installable as a
progressive web app (PWA) and playable offline.

**Play:** https://ramailamjad1995-cpu.github.io/starzoom/

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole game: track renderer, pods, music, menus, 4 languages |
| `manifest.webmanifest` | App name, icons, fullscreen landscape mode |
| `sw.js` | Service worker: offline play, 3D library and font caching |
| `vendor/three.min.js` | Three.js r128 for the 3D garage (MIT, see `vendor/three-LICENSE.txt`) |
| `assets/` | Game-ready images (compressed), loaded by `index.html` |
| `art/` | Original art from ChatGPT and the prompt pack (`PROMPTS.md`); not deployed |
| `icons/` | App icons (192, 512, maskable, Apple touch) |
| `.github/workflows/pages.yml` | Deploys to GitHub Pages on every push to `main` |
| `_headers` | Cache rules if you host on Netlify or Cloudflare Pages instead |

## Run locally

A service worker needs a web server, not `file://`:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Host it (GitHub Pages)

1. Push this repository to GitHub.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` deploys to `https://<user>.github.io/<repo>/`.

All paths are relative, so the game works in a sub-folder like that.
Any static host (Netlify, Cloudflare Pages, Vercel, your own server) also works: upload the files as they are.
PWAs need HTTPS; every host above provides it.

## Install on a phone

- **Android (Chrome):** open the link, then menu → *Install app* / *Add to Home screen*.
- **iPhone (Safari):** Share → *Add to Home Screen*.

## Releasing an update

1. Bump `CACHE` in `sw.js` (e.g. `starzoom-v2`) and `VERSION` in `index.html`.
2. Commit and push to `main`.
3. Players get the new version on their next launch (the page is fetched network-first).

## Purchases

Legend pods (Starlight Kiss, Rainbow Royale, Cosmic Crown) and gem packs are real-money purchases.
The web build shows their prices but cannot sell them; they need in-app purchases in the
store app version (with a parental gate if the game targets children).

## Saved data

Progress is stored in the browser's `localStorage` under `sprinkle-save-2`.
Keep that key name, or players lose their progress.
