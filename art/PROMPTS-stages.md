# Starzoom Racing League: 9-stage art pack (prompt for ChatGPT)

Paste everything below the line into ChatGPT in one message, with a screenshot of the current game attached for style reference.

---

You are making game art for **Starzoom Racing League**, a colourful kids' space racing game (landscape, mobile). It needs to match the art pack you made before: bright, glossy, stylised-realistic, with clean shapes, soft lighting, rich saturated colour and no gore. Palette anchors: electric cyan #2EE6FF, azure #2B8CFF, coral #FF5468, hot magenta #FF2E9A, sunset orange #FF7A1A, solar gold #FFC93C, emerald #22D07A, deep navy #0B1440 and white #F5F8FF. Add each stage's own colours on top.

The game now has **3 planets with 3 stages each (9 tracks)**. Every stage must look clearly different from the others, including the stages on the same planet.

## The 3 planets
The player races across the solar system: Earth first, then Mars, then Saturn. Each planet has its own colour family and some details shared by all 3 of its stages, so a player can tell which planet they are on at a glance.

- **Planet 1: Earth (home).** Fresh, friendly and full of life. Colours: leaf green, sky blue, sand gold, with neon cyan and magenta at night. Shared details: real Earth nature (pine and oak trees, cacti, ferns), white fluffy clouds by day, a yellow sun or a crescent moon. Earth is the easiest planet and should feel welcoming.
- **Planet 2: Mars (the red planet).** Dusty, warm and mysterious. Colours: rust red, burnt orange, butterscotch-pink sky, and purple-violet at night. Shared details: red rocks and wind-carved spires, fine red dust in the air, and Mars' two small moons, Phobos and Deimos, visible in the sky as small grey lumpy moons (in the cavern, seen through the cave opening). Far away, a tiny blue dot for Earth.
- **Planet 3: Saturn (the ringed giant).** Grand, cold and spectacular, the final planet. Saturn is a gas giant with no ground, so its first 2 stages are on its moons and the last is on its rings. Colours: pale gold and cream bands, ochre, icy blue and white, deep space black. Shared detail: **Saturn itself, with its rings, is always visible in the sky**, in pale gold and cream bands. It is small and hazy in the sandstorm, large in the frozen plains, and covers half the sky on the rings.
  - Stage 1 (Sandstorm) is on Titan, a moon with a thick orange hazy atmosphere.
  - Stage 2 (Frozen Plains) is on Enceladus, an icy white moon with ice geysers spraying in the distance.
  - Stage 3 is a metallic track laid on the rings themselves.

## Global rules (apply to every file)
- PNG with a real transparent background (alpha), except where a file says "opaque". No checkerboard pattern painted in, no white box, no drop shadow onto a background.
- No text, letters, numbers, logos or watermarks anywhere.
- Same camera and light as the earlier pack: seen from the race track at eye level, light from the upper left.
- **Few buildings.** Scenery should be mostly nature: rocks, trees, plants, crystals and terrain. At most one small man-made object type per stage, except the Night City.
- Keep the bottom 15% of every backdrop simple (flat ground or haze), because the race track covers it.
- Deliver everything as one zip named `starzoom-stages-art.zip`, with the exact file names below, plus a `list.txt` giving each file's name, size and a one-line description.

## Per stage: 3 backdrop files and 3 to 4 props

For each stage `<id>` make:
1. `<id>_sky.png`: **opaque**, 2048×512. The sky only, from the top of the screen down to the horizon, including any sun, moon or planet. The left and right edges must join seamlessly when tiled.
2. `<id>_far.png`: 2048×512, transparent above the skyline. Distant scenery (mountains, skyline, dunes) standing on the bottom edge. The left and right edges must join seamlessly. Low and wide, using about the lower 45% of the image.
3. `<id>_near.png`: 2048×512, transparent above. Nearer scenery (hills, tree lines, rock shelves) on the bottom edge, about the lower 35%. Tiles seamlessly left and right.
4. Props: each one is a single object, centred, standing on the bottom edge of a 640×640 canvas with transparent space around it. Floating objects are centred in the canvas instead.

### Planet 1: Earth
- **e1_forest**: Forest (Earth). Lush green forest on a sunny day, blue sky with a few soft clouds, rolling green hills, distant blue mountains. Props: `p_pine` (tall pine tree), `p_oak` (round broad-leaf tree), `p_bush` (flowering bush), `p_mossrock` (mossy boulder).
- **e2_desert**: Desert (Earth). Golden sand dunes, tall red mesas and buttes, hot hazy sky with a bright sun. Props: `p_cactus` (saguaro cactus), `p_mesa` (sandstone rock pillar), `p_desertgrass` (dry grass tuft), `p_windpump` (small old wind pump, the only man-made prop).
- **e3_city**: Night City (Earth). A futuristic city at night: glowing towers with neon trims in cyan and magenta, flying-car light trails, purple-navy sky with stars and a crescent moon. Props: `p_neontower` (slim futuristic tower), `p_streetlight` (curved futuristic street lamp, glowing), `p_holotree` (tree with glowing leaves), `p_holosign` (blank glowing hologram panel with no text).

### Planet 2: Mars
- **m1_reddesert**: Red Desert (Mars). Rust-red dunes and rocky plains, butterscotch-pink sky, a small pale sun, Phobos and Deimos as two small grey moons, an Olympus Mons-style volcano far away. Props: `p_marsrock` (red boulder), `p_marsspire` (tall wind-carved red rock), `p_rover` (small cute exploration rover, the only man-made prop).
- **m2_cavern**: Mountain Cavern (Mars). Inside a giant cave in a Martian mountain: dark red-brown rock walls, glowing orange crystals and lava cracks, a big opening in the distance showing the red sky. Extra file: `m2_ceiling.png`, 2048×256, transparent below. A jagged cave ceiling with stalactites hanging from the top edge, which tiles left and right. Props: `p_stalagmite`, `p_lavacrystal` (glowing orange crystal cluster), `p_caverock`.
- **m3_moondunes**: Moonlit Dunes (Mars). Purple-tinted desert at night with a giant pale moon (a huge, close-up Phobos) covering about a third of the sky (craters visible), stars, violet dunes and glowing purple-blue plants. Props: `p_purplerock`, `p_glowplant` (alien plant with glowing bulbs), `p_crystalspire` (violet crystal spire).

### Planet 3: Saturn
- **s1_sandstorm**: Sandstorm (Titan, Saturn's moon). Windy desert in a sandstorm: ochre-orange haze, dust clouds, wind-blown sand, silhouettes of rock arches half hidden in dust, a dim sun, and the outline of Saturn with its rings faint through the haze. Extra files: `fx_sandstorm_01.png` to `fx_sandstorm_04.png`, 1024×512 each. Transparent overlay frames of blowing dust streaks moving left to right, to be layered over the whole screen at about 50% opacity. Make them loop smoothly. Props: `p_windrock` (rock arch carved by wind), `p_dunespire`, `p_wreck` (small half-buried old probe, the only man-made prop).
- **s2_frozen**: Frozen Plains (Enceladus, Saturn's moon). Freezing area in blue and white: snowfields, frozen lakes, sharp frozen mountains in the distance, tall ice geysers spraying far away, a pale blue sky with ice crystals in the air, and a large Saturn with its rings low in the sky. Props: `p_icespike` (ice crystal spike), `p_snowrock` (snow-capped rock), `p_frosttree` (frozen tree covered in ice).
- **s3_rings**: Saturn's Rings (Saturn; a sprint race, not a loop). A metallic racing track laid across one of Saturn's rings. Black, starry space sky with a **giant Saturn covering about half of the sky**, with its rings visible. To the left and right, glowing ring dust and tumbling rocks. `s3_rings_far.png` is a glowing band of ring dust and small rocks fading into the distance. `s3_rings_near.png` is closer, bigger ring rocks with icy highlights. Props: `p_ringrock` (floating rock with icy rim light), `p_icechunk` (floating ice chunk), `p_ringbeacon` (slim metal beacon post with a cyan light, the only man-made prop).

## Power-ups and effects
- `buff_boost.png` (512×512): a floating hexagon power-up pickup, glossy gold, with a lightning bolt symbol. Means "endless boost for 3 seconds".
- `buff_shield.png` (512×512): the same hexagon shape in glossy cyan, with a shield symbol. Means "shield for 3 seconds".
- `fx_shield_01.png` to `fx_shield_04.png` (512×512 each): a transparent energy bubble that wraps around a small ship (oval, wider than tall). The frames loop as a shimmer.
- `fx_spin_01.png` to `fx_spin_04.png` (512×512 each): cartoon "dizzy" spin-out effect for after a crash: swirl lines and little stars, no faces. One-shot.

## Race effects
- `fx_dizzy_01.png` to `fx_dizzy_04.png` (256×128 each): 3 small gold and white stars circling in a flat oval, shown above a ship that is spinning out. The frames loop.
- `fx_hit_01.png` to `fx_hit_04.png` (512×256 each): a bump impact: a bright flash with an expanding oval shock ring and a few sparks, flat and wide (seen from behind the ship). Frame 1 is small and bright; frame 4 is a large, faded ring. One-shot.
- `fx_slipstream_01.png` to `fx_slipstream_04.png` (1024×512 each): transparent overlay of pale cyan wind streaks rushing toward the viewer from a point near the centre, thin and soft, for when the player tails another ship. The middle stays clear so the ship stays visible. The frames loop.
- `fx_confetti.png` (1024×1024): a sprite sheet of 16 single confetti pieces (ribbons, squares, stars) in the palette colours, in a 4×4 grid of 256×256 cells, each piece centred in its cell.
- `fx_photoflash.png` (1024×512): a camera-flash burst for a photo finish: soft white glow with a few light rays, transparent edges.
- `fx_trophy.png` (512×512): a glossy gold winner's trophy with a star on top, for the finish screen.

## Map
- `planet_earth.png`, `planet_mars.png`, `planet_saturn.png` (512×512 each): stylised planet icons for the map tabs, glossy, with a soft glow, all at the same size and angle so they look like a set.
  - Earth: blue oceans, green and gold continents, white swirling clouds.
  - Mars: rust red with darker canyons, a white polar cap, and its 2 tiny moons beside it.
  - Saturn: pale gold and cream bands with wide tilted rings.
- `planet_earth_locked.png`, `planet_mars_locked.png`, `planet_saturn_locked.png` (512×512 each): the same 3 icons, darkened to navy silhouettes with a faint rim light, for planets not yet unlocked.
- `k_map_earth.png`, `k_map_mars.png`, `k_map_saturn.png` (1728×800, **opaque**): map screen backgrounds. Each shows its planet large and off to one side (Earth with its Moon, Mars with Phobos and Deimos, Saturn with its rings and a few of its moons), with space and stars around it and some empty, darker space in the middle third so the 3 stage buttons stay readable.
- `node_<id>.png` for each of the 9 stage ids (512×512 each): round stage badge for the map, showing a tiny scene of that stage inside a glossy round frame. Use a gold frame for e3_city, m3_moondunes and s3_rings (the final stage on each planet) and a cyan frame for the rest.

## Check before delivering
- 9 stages × (sky + far + near) = 27 backdrop files, plus `m2_ceiling.png`.
- All the props listed above (about 30).
- `buff_boost`, `buff_shield`, 4 shield frames, 4 spin frames and 4 sandstorm frames.
- 4 dizzy, 4 hit and 4 slipstream frames, plus the confetti sheet, photo flash and trophy.
- 3 planet icons, 3 locked planet icons, 3 map backgrounds and 9 stage badges.
- The left and right edges of every sky, far and near image join when tiled.
- Nothing contains any text.
