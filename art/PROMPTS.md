# Starzoom Racing League: art prompt pack (ChatGPT)

One message gets every image the game needs: worlds, track textures, props, ships, effects, the full UI kit (sliceable panels and buttons), HUD, icons, logo, key art and store art.

How to use it:
1. Open a **new** ChatGPT chat. Attach 3–5 current screenshots (home, a race, the garage).
2. Paste the message below **once**. ChatGPT makes one image per reply: type **next** for the following one, **redo** to retry.
3. Save each image under the file name ChatGPT gives it. Upload them to this `art/` folder on GitHub, or send them in chat, in batches.
4. Check item 1 (the logo) spells **STARZOOM RACING LEAGUE** exactly before you go on.

```
You are the art director for my kids' mobile racing game STARZOOM RACING LEAGUE: a high-speed galactic racing league where pilots race sleek star fighters low over the ground of five alien worlds. The attached screenshots show the current game's layout and camera (low chase camera behind the racer on a track running to the horizon). Keep that layout and camera, but use this new look for everything. I will cut the images up and build them into the game, so follow the FORMAT RULES exactly.

STYLE (all images): vibrant stylized realism, like a premium mobile racing game, with a 1980s retro-futurist sci-fi poster flavour. Real-world materials made space-age: brushed and polished metal, carbon fibre, ceramic tiles, glass canopies, glowing engines, neon light strips, holographic glass. Bold readable shapes, clean surfaces, strong rim light, friendly dramatic lighting, high saturation. Very colourful: never grey, gloomy or muddy. Kid-friendly: no weapons, guns, missiles, explosions, damage or wreckage, nothing scary.
PALETTE: electric cyan #2EE6FF, hot magenta #FF2E9A, ultraviolet #7A3CFF, sunset orange #FF7A1A, solar gold #FFC93C, emerald #22D07A, deep space navy #0B1440, clean white #F5F8FF.
NEVER: text, letters, numbers, logos, insignia, brand names, real or famous vehicles, characters or franchises, people, watermarks. Only item 1 (the logo) and the UI MOCKUP items may contain text.

FORMAT RULES BY TYPE:
[BACKDROP] Landscape (wide) PNG, transparent background (no sky, no stars, no clouds). Shapes sit along the bottom edge and fill the full width edge to edge so the image can repeat side by side. Flat side-on view, horizon level, no track, no vehicles.
[TILE] Square PNG, opaque. Seamless texture that tiles perfectly in all directions, seen straight from above, even lighting, no shadows from objects, no perspective, no objects cut by the edges.
[PROP] PNG, transparent background, one single object centred, front-facing with a slight 3/4 turn, base touching the bottom edge of the image. Use the shape given (square, tall or wide).
[SHIP] Landscape (wide) PNG, transparent background. The same ship twice side by side with a clear gap: left a 3/4 front view, right a straight rear view (what the player sees while racing, engines glowing). Hovering, no landing gear, no weapons. Body colour magenta with cyan and white trim so it can be recoloured.
[SHEET] Square PNG, transparent background. A 2x2 grid of 4 animation frames of the same effect, each frame exactly one quarter of the image, centred in its cell, nothing crossing into another cell, no grid lines.
[ICON] Square PNG, transparent background, object centred filling about 80% of the image, glossy, thin bright outline so it reads on dark and light panels.
[SLICE] Square PNG, transparent background outside the shape. A stretchable UI frame made for 9-slice scaling: all decoration (rounded corners, glow, bevel, corner details) stays inside the outer 18% on each side; the four edges between the corners are perfectly uniform along their length; the centre is one flat even fill with no detail, gradient or texture. Front-on, no perspective, no drop shadow outside the shape, no text.
[BUTTON] Wide PNG (about 3:1), transparent background. A rounded pill-shaped game button, glossy, front-on, no text or icon. Both rounded ends identical; the middle third plain and uniform so it can stretch sideways. Soft darker lip along the bottom for a pressable 3D look.
[ART] Full background, not transparent.
[UI MOCKUP] Landscape phone screen, 2.16:1 (like 844x390). Clean mobile game UI in this style. Short labels allowed. Everything fits on one screen, nothing scrolls.

HOW TO WORK: make the images ONE AT A TIME, in the order below. Write the file name with each image. After each image, wait until I reply "next". If I reply "redo", make the same item again.

THE LIST:

LOGO
1. logo.png [transparent background, wide] Game logo with the exact words "STARZOOM" (large, top line) and "RACING LEAGUE" (smaller, below). Chunky italic chrome letters with magenta-to-cyan gradient fill, glowing outline, a streaking star and speed lines. Check spelling carefully.

WORLDS: BACKDROPS
2. w1_far.png [BACKDROP] Dune Planet far layer: towering red-orange desert mesas with a domed spaceport and solar towers on top, warm haze.
3. w1_near.png [BACKDROP] Dune Planet near layer: rolling orange sand dunes with half-buried metal pipelines and small rock spires.
4. w2_far.png [BACKDROP] Neon Megacity far layer: skyline of chrome and glass skyscrapers with cyan and magenta light strips, sky bridges, landing-pad towers.
5. w2_near.png [BACKDROP] Neon Megacity near layer: row of low futuristic buildings, glowing barriers, holographic panels with abstract shapes only.
6. w3_far.png [BACKDROP] Jungle Moon far layer: misty alien jungle hills with giant glowing trees and a white research dome.
7. w3_near.png [BACKDROP] Jungle Moon near layer: dense wall of huge alien leaves and ferns with bioluminescent cyan and magenta glow.
8. w4_far.png [BACKDROP] Glacier Peaks far layer: jagged blue-white ice mountains with an orbital elevator cable rising from one peak, aurora tint on the snow.
9. w4_near.png [BACKDROP] Glacier Peaks near layer: frozen ridge with ice crystals, snowy radar dishes and blinking antenna masts.
10. w5_far.png [BACKDROP] Orbital Ring (space) far layer: huge ringed gas giant in violet and orange plus two small moons, in the lower half; rest fully transparent.
11. w5_near.png [BACKDROP] Orbital Ring near layer: row of floating asteroids with metal mining rigs and glowing beacons.

WORLDS: GROUND AND TRACK TEXTURES
12. t_ground1.png [TILE] Dune Planet ground: orange desert sand with small ripples and pebbles.
13. t_ground2.png [TILE] Neon Megacity ground: dark metal city plating with thin glowing cyan seams.
14. t_ground3.png [TILE] Jungle Moon ground: mossy alien turf with tiny glowing spores.
15. t_ground4.png [TILE] Glacier Peaks ground: packed snow with blue ice patches.
16. t_ground5.png [TILE] Orbital Ring ground: violet asteroid rock with crystal flecks.
17. t_track.png [TILE] Race track surface: smooth dark ultraviolet asphalt-like composite with subtle fine grain, no lines or markings.
18. t_kerb.png [TILE] Track edge kerb: alternating magenta and white stripe blocks with a thin cyan light strip, straight, running vertically.

TRACKSIDE PROPS
19. p_gate.png [PROP, wide] Start/finish gate arching over a track: chrome frame, cyan and magenta light strips, blank glowing panel on top, empty space underneath, front view.
20. p_pad.png [PROP, wide] Flat boost pad lying on the track, seen from behind and above at a low angle, glowing cyan chevrons pointing forward.
21. p_pylon.png [PROP, tall] Racing pylon: slim white metal tower with stacked glowing cyan rings.
22. p_beacon.png [PROP, tall] Track-edge beacon post with a magenta light on top.
23. p_banner.png [PROP, square] Blank holographic billboard on a metal stand, glowing cyan frame, empty panel with an abstract gradient only.
24. p_barrier.png [PROP, wide] Low rounded track barrier segment, white with magenta stripes and cyan lights.
25. p_rock.png [PROP, square] Red desert rock spire with metal survey markers.
26. p_hangar.png [PROP, square] Small domed desert hangar with an open door and warm light inside.
27. p_solar.png [PROP, tall] Futuristic solar tree: metal trunk with shining blue panels like leaves.
28. p_tower.png [PROP, tall] Slim city light tower with neon strips and a small landing pad on top.
29. p_lamp.png [PROP, tall] Futuristic street lamp with a curved chrome arm and a glowing cyan bar light.
30. p_drone.png [PROP, square] Friendly camera drone hovering, four small glowing rotors, round lens, floating.
31. p_fern.png [PROP, square] Giant alien fern with glowing cyan veins.
32. p_mushroom.png [PROP, tall] Giant alien mushroom-tree with a glowing magenta cap.
33. p_dome.png [PROP, square] Small white research pod with a glass dome and blinking lights.
34. p_icetree.png [PROP, tall] Crystal ice tree with frosty blue branches.
35. p_dish.png [PROP, square] Snow-covered radar dish on a metal base.
36. p_crystal.png [PROP, tall] Cluster of glowing violet space crystals.
37. p_asteroid.png [PROP, square] Floating asteroid with a small mining rig and a glowing beacon.
38. p_satellite.png [PROP, square] Colourful satellite with solar wings, floating.
39. p_obstacle.png [PROP, square] Soft hovering track bumper: round inflatable-looking magenta and white buoy with a cyan light, floating just above the ground.

SHIPS (3 tiers, 3 ships each)
40. s1_comet.png [SHIP] Starter "Comet": small rounded racer, single bubble canopy, two chunky engines on short side arms.
41. s2_dart.png [SHIP] Starter "Dart": slim arrow-shaped racer, one long central engine, small fins.
42. s3_hopper.png [SHIP] Starter "Hopper": compact wide racer, twin round engines on pylons, friendly rounded nose.
43. s4_falcon.png [SHIP] Pro "Falcon": sleek swept-wing star fighter racer, twin engines, sharper lines.
44. s5_marlin.png [SHIP] Pro "Marlin": long needle-nose racer with a dorsal fin and two side engine pods.
45. s6_nova.png [SHIP] Pro "Nova": wide delta-wing racer with glowing wing edges and three engines.
46. s7_aurora.png [SHIP] Legend "Aurora": elegant flagship racer, forward-swept wings, golden trim, halo light ring above the canopy.
47. s8_eclipse.png [SHIP] Legend "Eclipse": dramatic split-wing racer with four engines and a long light trail.
48. s9_sovereign.png [SHIP] Legend "Sovereign": regal crown-shaped racer with layered golden wings and a big central engine.

EFFECTS (animation sheets)
49. fx_engine.png [SHEET] Engine exhaust flame seen from behind: round cyan-white jet flame flickering, 4 frames.
50. fx_boost.png [SHEET] Boost burst seen from behind: bigger magenta and cyan flame with a shock ring, 4 frames.
51. fx_orb.png [SHEET] Collectible energy star: golden four-point star in a soft light orb, rotating, 4 frames.
52. fx_sparkle.png [SHEET] Pickup sparkle burst: gold and cyan star sparkles expanding and fading, 4 frames.
53. fx_bump.png [SHEET] Soft bump puff when hitting a bumper: round cartoon cloud of cyan sparks, harmless and cute, 4 frames.
54. fx_confetti.png [SHEET] Victory confetti burst in all palette colours, 4 frames.

ICONS
55. i_credit.png [ICON] Space credit: gold hexagonal coin with a glowing star in the middle.
56. i_crystal.png [ICON] Premium energy crystal glowing magenta to cyan.
57. i_crate.png [ICON] Supply crate reward: metal cargo crate, orange and white, glowing seams, star on the latch.
58. i_daily.png [ICON] Daily supply drop: small capsule with a parachute and glowing gift lights.
59. i_missions.png [ICON] Mission tablet: glowing holographic clipboard with checkmarks.
60. i_map.png [ICON] Star map: holographic globe with orbit lines.
61. i_garage.png [ICON] Hangar: arched hangar door with a ship silhouette and light spilling out.
62. i_shop.png [ICON] Shop: glowing cargo pod with a star.
63. i_settings.png [ICON] Settings: chrome gear with a cyan glowing centre.
64. i_play.png [ICON] Play: bold glowing triangle play symbol with speed lines.
65. i_pause.png [ICON] Pause: two rounded glowing bars.
66. i_back.png [ICON] Back: bold rounded left-pointing arrow.
67. i_arrow.png [ICON] Next: bold rounded right-pointing arrow.
68. i_lock.png [ICON] Lock: chunky gold padlock with a cyan glow in the keyhole.
69. i_star_on.png [ICON] Earned star: glossy gold five-point star.
70. i_star_off.png [ICON] Empty star: the same star shape as dark navy glass with a faint outline.
71. i_check.png [ICON] Check mark: emerald glowing tick.
72. i_sound.png [ICON] Sound: speaker with sound waves.
73. i_music.png [ICON] Music: two musical notes.
74. i_vibrate.png [ICON] Vibration: phone with shake lines.
75. i_camera.png [ICON] Camera view: small camera with a ship outline.
76. i_language.png [ICON] Language: globe with a speech bubble.
77. i_medal1.png [ICON] Gold first-place medal with a star.
78. i_medal2.png [ICON] Silver second-place medal with a star.
79. i_medal3.png [ICON] Bronze third-place medal with a star.
80. i_trophy.png [ICON] Champion trophy cup in gold with a ringed planet on top.
81. i_boss.png [ICON] Boss race emblem: winged gold shield with a star.
82. i_upgrade.png [ICON] Upgrade: glowing upward chevrons over a wrench.
83. i_paint.png [ICON] Paint: spray can with a rainbow mist.

UI KIT (sliceable)
84. ui_panel.png [SLICE] Main panel: dark navy glass with a glowing cyan neon edge and small corner brackets.
85. ui_panel_alt.png [SLICE] Secondary card: lighter translucent ultraviolet glass with a thin magenta edge.
86. ui_popup.png [SLICE] Popup window frame: navy glass with a thick magenta-to-cyan gradient neon edge and bold corner details.
87. ui_tile.png [SLICE] Small shop item card: navy glass with a gold edge.
88. ui_tile_active.png [SLICE] The same card highlighted: brighter edge glow in magenta.
89. ui_hud.png [SLICE] Small HUD readout box: semi-transparent navy glass with a thin cyan edge, very light so the race shows through.
90. btn_green.png [BUTTON] Emerald green main button (Play, Claim).
91. btn_magenta.png [BUTTON] Hot magenta button.
92. btn_cyan.png [BUTTON] Electric cyan button.
93. btn_gold.png [BUTTON] Solar gold button (Garage, Buy).
94. btn_violet.png [BUTTON] Ultraviolet button.
95. btn_glass.png [BUTTON] Secondary button: white-blue glass with a cyan edge.
96. btn_off.png [BUTTON] Disabled button: flat cool grey-violet, no glow.
97. btn_round.png [ICON] Round button base: glossy circular cyan-edged navy glass button, empty, front-on (for arrows and pause).
98. btn_square.png [ICON] Square rounded-corner button base: glossy navy glass with a magenta edge, empty (for side menu icons).
99. bar_track.png [BUTTON] Empty progress bar track: thin dark navy glass pill with an inner shadow.
100. bar_fill.png [BUTTON] Progress bar fill: thin glowing cyan pill with a bright highlight line.
101. chip.png [BUTTON] Currency chip: dark navy pill with a cyan edge and an empty round slot on the left end for an icon.
102. badge_level.png [ICON] Level badge: hexagon with magenta-to-violet gradient and a white rim, empty centre.
103. tab_on.png [BUTTON] Selected tab: bright magenta pill with a glow.
104. tab_off.png [BUTTON] Unselected tab: dark violet glass pill.
105. toggle_on.png [BUTTON] On switch: emerald glowing track with a white knob on the right.
106. toggle_off.png [BUTTON] Off switch: dark grey-violet track with a white knob on the left.
107. pip_on.png [ICON] Upgrade pip filled: small rounded glowing emerald capsule.
108. pip_off.png [ICON] Upgrade pip empty: small rounded dark glass capsule.
109. swatch_ring.png [ICON] Paint selection ring: glowing magenta circle outline with an empty transparent centre.
110. node_open.png [ICON] Map level node: glowing magenta orb button, empty centre for a number.
111. node_done.png [ICON] Map node completed: glowing emerald orb, empty centre.
112. node_locked.png [ICON] Map node locked: dark glass orb with a small gold lock.
113. node_boss.png [ICON] Boss map node: larger gold orb with wings, empty centre.
114. turntable.png [PROP, wide] Garage turntable: round glowing platform seen at a low 3/4 angle, cyan ring lights, empty.

TOUCH CONTROLS AND HUD
115. joy_track.png [BUTTON] Steering slider track: wide translucent navy glass pill with faint left and right arrow marks at the ends.
116. joy_knob.png [ICON] Steering knob: glossy round magenta and white knob with a cyan glow ring.
117. btn_boost.png [ICON] Big round BOOST button: glowing gold and orange disc with a flame and chevrons, no text.
118. hud_speed.png [ICON] Round speedometer dial frame with a cyan arc, empty centre, no numbers.
119. hud_minimap.png [SLICE] Minimap frame: rounded square navy glass with a cyan edge and a small ship marker in one corner.

KEY ART, BACKGROUNDS AND STORE
120. k_splash.png [ART, landscape wide] Splash screen: one magenta star fighter racer bursting toward the camera with a cyan speed trail through a vivid nebula. Centre and bottom-centre simple for the logo and a loading bar.
121. k_home.png [ART, landscape wide] Home screen background: three star fighter racers speeding toward the camera over the Dune Planet track at sunset, start gate behind them, light trails. Top-centre third simple for the logo, bottom fifth calm for buttons.
122. k_garage.png [ART, landscape wide] Hangar background: bright futuristic hangar interior, polished floor, a glowing turntable left of centre with no ship on it, tool arms and neon strips, big window showing a planet. Right 45% calm and darker for an info panel.
123. k_map.png [ART, landscape wide] Map background: a colourful galaxy star chart with five glowing planets connected by a curving light route, calm areas for buttons.
124. k_menu.png [ART, landscape wide] Generic menu background: soft blurred nebula in ultraviolet, magenta and navy with a few stars, very calm.
125. icon.png [ART, square] App icon: a magenta star fighter racer seen from the front, glowing cyan engines, speeding toward a bright star, ultraviolet to navy background. Big bold shapes readable at tiny size, everything important inside the central 80% circle. No text.
126. feature.png [ART, landscape wide] Store banner: four star fighter racers in magenta, cyan, orange and gold racing side by side toward the camera, the background blending left to right through desert, neon city, alien jungle, ice peaks and space. Left third kept simple for a title. No text.

UI MOCKUPS (references only)
127. ui_home.png [UI MOCKUP] Home: level badge top left, credits and crystals top right, Daily, Missions and Crate buttons down the left, the STARZOOM RACING LEAGUE logo and a big PLAY button in the centre, MAP, HANGAR, SHOP and SETTINGS buttons along the bottom, race scene behind.
128. ui_garage.png [UI MOCKUP] Hangar: back button and title top left, currencies top right, ship on the turntable on the left with left/right arrows, right panel with Speed, Boost, Power and Handling bars, level pips with an UPGRADE button, five paint swatches, and a SELECT button.
129. ui_map.png [UI MOCKUP] Map: back button and title, five world tabs, ten level nodes along a curving route (last one a boss), stars under each node.
130. ui_hud.png [UI MOCKUP] Race HUD over the chase view of a star fighter: position and lap top left, speed and boost bar under it, timer top centre, minimap and pause top right, BOOST button bottom left, steering slider bottom right.
131. ui_results.png [UI MOCKUP] Results popup: big place medal and "YOU WON!", three stars, three goal checkmarks, credits earned, and NEXT, RETRY, HANGAR, HOME buttons.

Start now with item 1.
```

Tips:
- Transparent background missing: reply **"Same item, fully transparent background."**
- Style drifting: reply **"Redo, match the style of the earlier images."**
- Slice items with detail in the middle: reply **"Redo, keep the centre completely flat and plain."**
