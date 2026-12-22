# Art prompt pack (for ChatGPT image generation)

How to use it:

1. Start **one** ChatGPT chat for the whole set. Paste the **style guide** first.
2. Generate the **style test** below. Regenerate until you love it; that image is the style reference for everything else.
3. For every other asset, attach the style-test image and paste the prompt for that asset.
4. Download each PNG and name it as listed. Upload the files to the `art/` folder on GitHub (or send them in chat), and I'll wire them into the game.

Rules for every image: **PNG, no text, no logos, no letters, no watermark.** Props and icons need a **transparent background**.

What stays in code: the pods, track, sky and HUD. Pods are drawn in code so they can be repainted in any colour and upgraded, so ChatGPT only makes pod art for marketing.

---

## 1. Style guide (paste first)

```
You are the art director for a kids' mobile racing game called Sprinkle Star Racers: candy-coloured hover pods racing through sweet-themed worlds. Every image you make for this chat must follow this style guide.

Look: glossy candy-pop illustration with a 1980s summer city-pop poster mood. Clean flat colour shapes, smooth vertical gradients, crisp hard-edged shadows, soft rim light, a little glossy highlight on rounded forms. Bright, cheerful, friendly, readable on a small phone screen. Simple shapes with chunky rounded silhouettes; no fine noisy detail; no realistic textures; no grit, no horror, nothing scary.

Palette (use these as the main colours):
hot pink #FF4F9A, candy violet #8A3CFF, deep purple #5A1FB0, sunshine yellow #FFC93C, mint #3FE0B0, sky blue #2B8CFF, cyan glow #5EF2FF, cream #FFFAFD, cookie brown #D9984F.

Always: no text, no letters, no numbers, no logos, no brand names, no real or famous characters, no people. PNG.
Reply "Ready" and wait for my first request.
```

## 2. Style test

```
Style test, landscape (wide): a candy-pop racetrack scene. A violet road curves toward the horizon through pink cookie-crumb dunes, giant lollipops and gumdrops beside the road, a tall layered cake on the horizon, pastel sunset sky with puffy clouds. Low camera, as seen by a racer. This image will be the style reference for all later images.
```

---

## 3. World backdrops (10 images)

Each world has a **far** layer (on the horizon) and a **near** layer (closer hills or plants in front of it). Both are **landscape (wide), transparent background**. The sky stays transparent because the game draws it, which lets day, sunset and night work.

Shared ending to paste after each backdrop prompt:

```
Landscape (wide) PNG, transparent background above the shapes (no sky, no clouds). Shapes sit along the bottom edge and fill the full width edge to edge, so the image can repeat side by side. Flat side-on view, horizon level, no road, no vehicles. Match the style reference.
```

| File | Prompt |
|---|---|
| `w1_far.png` | Cookie Dunes, far: a horizon row of giant layered cakes and cupcake towers in cream, pink and cookie brown, soft and slightly hazy. |
| `w1_near.png` | Cookie Dunes, near: low rolling cookie-crumb sand dunes in warm golden brown with chocolate-chip dots and pink sprinkle specks. |
| `w2_far.png` | Bubblegum City, far: a skyline of rounded candy skyscrapers in pink, violet and mint with glowing windows and bubble-shaped domes. |
| `w2_near.png` | Bubblegum City, near: a row of rounded pink and mint hedge bushes with small heart-shaped flowers. |
| `w3_far.png` | Gummy Jungle, far: soft rolling hills made of translucent gummy candy in green, teal and pink. |
| `w3_near.png` | Gummy Jungle, near: a lush jungle canopy edge with big rounded leaves, hanging vines and spotted candy mushrooms. |
| `w4_far.png` | Ice Cream Peaks, far: snowy mountain peaks shaped like giant ice-cream scoops (strawberry, mint, vanilla) with drippy edges. |
| `w4_near.png` | Ice Cream Peaks, near: a row of pastel pine trees dusted with white sugar snow. |
| `w5_far.png` | Starlight Sweets (space), far: a big ringed candy planet in pink and violet with a swirl pattern, a few small moons. Night-friendly glow. |
| `w5_near.png` | Starlight Sweets (space), near: floating rocky islands made of violet crystal candy, glowing cyan edges. |

## 4. Roadside props (25 images)

Shared ending for every prop:

```
Square PNG, transparent background. One single object, centred, front-facing with a slight 3/4 turn, the base touching the bottom edge of the image (it stands on the ground). Thick soft outline, bold readable silhouette. Match the style reference.
```

| World | File | Prompt |
|---|---|---|
| 1 | `p_lolly.png` | A giant swirl lollipop on a white stick, pink and white spiral. |
| 1 | `p_cane.png` | A giant candy cane stuck in the ground, red and white stripes. |
| 1 | `p_gumdrop.png` | A big shiny gumdrop with sugar crystals, mint green. |
| 1 | `p_donut.png` | A giant glazed donut standing on its edge, pink icing, rainbow sprinkles. |
| 1 | `p_cookie.png` | A giant chocolate-chip cookie half-buried in sand. |
| 1 | `p_palm.png` | A cartoon palm tree with a candy-striped trunk and glossy green leaves. |
| 2 | `p_cupcake.png` | A tall cupcake-shaped tower building with swirled frosting roof and round windows. |
| 2 | `p_sign.png` | A blank rounded billboard on two posts, pink frame, empty mint panel (no text). |
| 2 | `p_lamp.png` | A street lamp with a curly pole and a glowing round yellow bulb. |
| 3 | `p_mushroom.png` | A big spotted mushroom with a red cap and white dots. |
| 3 | `p_gummy.png` | A giant translucent gummy bear-like blob creature, simple and cute, no face details beyond two dot eyes. |
| 3 | `p_fern.png` | A low bushy fern clump with round glossy leaves. |
| 4 | `p_cone.png` | A giant ice-cream cone with two scoops, waffle pattern. |
| 4 | `p_pine.png` | A pastel mint pine tree with sugar snow on its branches. |
| 4 | `p_popsicle.png` | A giant pink popsicle on a wooden stick, one bite missing. |
| 5 | `p_crystal.png` | A tall violet candy crystal cluster with glowing cyan edges. |
| 5 | `p_planet.png` | A small floating ringed planet, pink with a swirl. |
| 5 | `p_beacon.png` | A slim glowing space beacon pole with a cyan light on top. |
| all | `p_arch.png` | A big rounded start/finish arch made of candy, pink and violet stripes, empty banner (no text). |
| all | `p_pad.png` | A flat glowing boost pad seen from above at an angle, cyan chevron arrows. |
| all | `p_star.png` | A collectible golden star with a glossy highlight and a soft glow. |
| ui | `i_coin.png` | A shiny gold coin with a star embossed on it. |
| ui | `i_gem.png` | A faceted rainbow candy gem, pink to violet to cyan. |
| ui | `i_chest.png` | A treasure chest made of candy, orange and yellow, a star on the lock. |
| ui | `i_gift.png` | A wrapped gift box, pink with a yellow ribbon bow. |

## 5. Home and splash key art (2 images)

```
k_home.png: Landscape (wide). Key art for the home screen: three candy-coloured hover pods (round cabin with glass bubble top, two big rocket engines on arms, glowing exhausts) racing toward the camera on a violet road through Cookie Dunes at golden hour, lollipops and cakes beside the road, sparkles and sprinkles in the air. Leave the centre-top third simple (sky) so the logo can sit there. Match the style reference.
```

```
k_splash.png: Landscape (wide). Close-up of one pink hover pod bursting forward with a cyan speed trail, star sparkles, swirl candy background in pink and violet. Simple centre so a loading bar can sit on top. Match the style reference.
```

## 6. App icon and store art

```
icon.png: Square, opaque background (no transparency). App icon: a cute pink hover pod (glass bubble cabin, two big round engines with cheerful glowing exhausts) seen from the front, sitting on a violet road that runs to a star on the horizon, hot-pink to violet radial background. Big bold shapes that read at tiny size; keep everything inside the central 80% circle. No text.
```

```
feature.png: Landscape (wide), opaque. Store feature banner: four hover pods in different candy colours racing side by side across a rainbow of the five worlds blending left to right (cookie dunes, bubblegum city, gummy jungle, ice cream peaks, candy space). Leave the left third simple for a title. No text.
```

---

## Tips

- **Keep it consistent:** stay in the same chat and attach the style-test image each time. If one image drifts, say "closer to the style reference: flatter colours, thicker outline".
- **Transparent edges:** if a background isn't transparent, say "same image, fully transparent background".
- **Backdrops that don't repeat cleanly** are fine; I blend the edges when I add them.
- **Ownership:** keep the prompts free of artist names, game names and brands. That keeps the art safe to use in a store app.
