# Starzoom Racing League: obstacles and rough-ground pack (prompt for ChatGPT)

Paste everything below the line into ChatGPT in one message, with a screenshot of the game attached.

---

You are making more game art for Starzoom Racing League, the colourful kids' space racing game you made the 9-stage pack for. Match that pack exactly: bright, glossy, stylised-realistic, soft light from the upper left, the same palette (electric cyan #2EE6FF, azure #2B8CFF, coral #FF5468, hot magenta #FF2E9A, sunset orange #FF7A1A, solar gold #FFC93C, emerald #22D07A, deep navy #0B1440, white #F5F8FF).

WHAT IS NEW IN THE GAME
The race track now has a strip of rough ground on both sides (grass, dirt, sand, ice and so on, depending on the stage). Breakable obstacles stand on that rough ground. If a ship hits one, it smashes apart with a crash and the ship slows down. The obstacles must look fun to smash, never dangerous or violent: no people, no animals, no fire damage, no gore.

GLOBAL RULES
- PNG with a real transparent background (alpha). No checkerboard painted in, no white box, no drop shadow onto a background.
- No text, letters, numbers, logos or watermarks.
- Seen from the race track at eye level, slightly from behind, like the earlier props.
- Each object is a single item, centred, standing on the bottom edge of its canvas.
- Deliver one zip named starzoom-obstacles-art.zip with the exact file names below and a list.txt (file name, size, one-line description).

1. BREAKABLE OBSTACLES (640x640 each, 3 per planet)
Each obstacle needs 2 files: <name>.png (whole) and <name>_broken.png (the same object smashed into 5-8 chunky pieces flying apart, still roughly in the same spot, with a few sparkles, on the same 640x640 canvas).

Earth:
- ob_e_barrier: a red and white racing barrier block with glowing cyan stripes.
- ob_e_cones: a cluster of 3 glossy orange traffic cones with white rings.
- ob_e_crate: a stack of 2 wooden supply crates with metal corners.

Mars:
- ob_m_crate: a white and orange space cargo crate with a glowing star badge.
- ob_m_drone: a small parked cargo drone, landing legs down, cute and round.
- ob_m_marker: a tall red and white track-marker post with a blinking light.

Saturn:
- ob_s_ice: a glowing blue ice-block barrier.
- ob_s_buoy: a floating space buoy with a cyan light (centred in the canvas, not on the bottom edge).
- ob_s_capsule: a small parked escape-pod capsule, white with gold trim.

Shared:
- ob_parked_ship: a small parked star-fighter racer seen from behind, white body with magenta panels (the game recolours the magenta), landing skids down, canopy closed and empty.
- ob_lightpost: a slim futuristic light post with a cyan lamp, about 3 times taller than wide.

2. EFFECTS
- fx_crash_01.png to fx_crash_04.png (512x512 each): a cartoon smash burst for hitting an obstacle: a white flash star, chunky bits and small stars flying out. One-shot, frame 1 small and bright, frame 4 large and faded.
- fx_dust_01.png to fx_dust_04.png (256x256 each): a small puff of dust kicked up behind a ship driving on rough ground, soft and round. Neutral beige so the game can tint it. Loops.
- fx_ice_01.png to fx_ice_04.png (256x256 each): the same puff, but as sparkling ice spray, for the frozen stage.

3. ROUGH-GROUND STRIPS (opaque, 512x128 each, tileable left-right AND top-bottom)
Top-down texture of the rough ground beside the track, used as a repeating strip:
- rough_grass.png: short rough grass with small stones and a few tiny flowers.
- rough_sand.png: golden desert sand with small pebbles and ripples.
- rough_city.png: dark textured asphalt shoulder with faint neon reflections.
- rough_mars.png: rust-red gravel and small rocks.
- rough_cave.png: dark red-brown rocky floor with tiny glowing orange specks.
- rough_dunes.png: violet sand with small glowing crystals.
- rough_titan.png: ochre wind-swept sand.
- rough_ice.png: crunchy white snow and blue ice crust.
- rough_rings.png: dark metal grating with glowing ring dust in the gaps.

4. UI
- i_tilt.png (256x256): an icon of a phone held sideways, tilting left and right, with curved arrows on both sides. Glossy, cyan and white, for the tilt-steering setting.
- i_crash.png (256x256): a small cartoon smash-burst icon in orange and white, for the race results.

CHECK BEFORE DELIVERING
- 11 obstacles x 2 (whole + broken) = 22 files.
- 4 crash, 4 dust and 4 ice frames.
- 9 rough-ground strips, each tiling seamlessly in both directions.
- 2 UI icons.
- Nothing contains any text.
