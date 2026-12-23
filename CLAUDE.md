# Starzoom Racing League

A kids' space racing game: a single `index.html` (canvas + vanilla JS, no build step) plus `assets/*.webp`.
Live on GitHub Pages: https://ramailamjad1995-cpu.github.io/starzoom/ (every push to `main` deploys).

## Run and test
- Serve the folder: `python -m http.server 8765`, then open http://localhost:8765/ (the service worker needs http, not `file://`).
- Before shipping, check landscape phone sizes (667x375, 844x390, 932x430) and desktop. **No menu may scroll**: every screen fits a fixed 800x400 stage that `fitUI()` scales.
- For a quick test copy, use `sed 's/LAPS=3/LAPS=1/'` to get 1-lap races and disable `navigator.serviceWorker.register`. Don't commit that copy.

## Balance
- Rival top speed: `lead` in `tdef` = 8600 + 470 per stage (+150 on boss races). A player in 3rd or worse who is far behind gets a 4% catch-up boost. The rough shoulder caps speed at 78%. Breakable roadside obstacles (`s.obs`) slow you to 60%.
- `tools/sim-campaign.js` plays whole campaigns with a bot (`kid` or `good` skill) and the real reward and shop rules. `tools/sim-races.js` races set ship and upgrade combinations. Both need a copy of index.html that exposes internals as `window.__X` (see the top of each script).
- Last tuning (2.5.0, curvy tracks + shoulders): a good bot finishes in about 15 races (a few losses on harder tracks), a kid-skill bot in 25-34.

## Release
Bump `CACHE` in `sw.js` and `VERSION` in `index.html`, then commit and push to `main`.

## Game structure (in index.html)
- `STAGES` holds 9 stage looks (3 planets × 3: Earth forest/desert/night city, Mars red desert/cavern/moonlit dunes, Saturn sandstorm/frozen/rings). Each has a sky, ground and road colours, props, `far`/`near` backdrop keys, weather `wx`, plus extras: `tint`, `moon`, `saturn`, `cave`, `stars`, `sprint`.
- `tdef(w,t)` gives the track definition. The last stage on each planet is the boss race. Saturn's Rings is a 1-lap sprint.
- The race uses a pseudo-3D road (`track`, `render`, `drawSeg`) on a 640x360 canvas drawn at 2x. The road width is `RW`.
- Ships are images `assets/sN_name_{rear,front}.webp`, recoloured per paint by `tintShip()`, which remaps the magenta body only.
- Gameplay: ships are clamped to the road, and the ship in front spins out on a collision. The power-ups are `buff` B (endless boost for 3s) and S (shield for 3s).
- Scenery: `ZONES` (keyed by a stage's `art` id) splits each track into zones of 40-110 segments, each with its own prop mix and spacing. Props get random size and mirroring. Landmarks (`l`) appear only every 280-440 segments.
- Music: `SONGS` are `pop()` songs (build, verse, then a chorus that plays the `hook` melody). Old jazzy songs are kept as `SONGS_OLD`.
- Steering: joystick, keys, or tilt (`S.tilt`, on by default on touch devices; `deviceorientation` beta in landscape, re-zeroed at GO). Boost needs at least `BMIN` to start.
- Save data: localStorage key `sprinkle-save-2` (kept on purpose). `S.ver=2` is the 9-track layout.
- UI text comes from the `TX` table in 4 languages (en, fr, es, de). Every new string needs all 4.

## Art workflow
- The art is made with ChatGPT. Prompts: `art/PROMPTS.md` (the first pack) and `art/PROMPTS-stages.md` (the 9-stage pack, added in 2.3.0).
- Each stage has `art:'<id>'`, which loads `<id>_sky`, `<id>_far` and `<id>_near`. Painted skies replace the code-drawn sky, moon and Saturn. Map screens use `k_map_<planet>`, `planet_<planet>[_locked]` and `node_<id>`.
- Convert source PNGs into small webp files in `assets/` (backdrops 1024x256, props up to about 320px tall, icons 160px). `tools/build_assets.py` did this for the first pack.
- Preload new race images in `RACE_ART` and point `STAGES` entries at the new keys.

## Not done yet
- Legend ships are paid only and disabled in the web build. Late tracks may be hard without them.
