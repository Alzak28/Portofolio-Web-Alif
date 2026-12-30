---
title: Six Left
summary: Arrange six rounds, chain elemental attacks, and dodge the Sheriff’s volleys to win back your train ticket in this top-down Western roguelite.
challenge: "A round can change the next shot, even across a reload. Reading the cylinder icons in order gives the wrong prediction."
decision: "I run the combat rules on a copy of the cylinder so the preview can look ahead without spending ammunition."
outcome: "All 76 Unity tests passed. In a 60-second WebGL run, 95% of frames took 14 ms or less."
year: "2026"
role: Game developer
stack: [Unity 6, "C#", WebGL]
order: 0
links:
  itch: https://aliffathur.itch.io/six-left
cover: /six-left.webp
gameplay:
  src: /six-left-gameplay.webm
  alt: The gunslinger dodges fire on the railway tracks.
screenshot: /six-left-rail.webp
screenshotAlt: The gunslinger dodges overlapping attacks in a rail yard. Two icons beside the crosshair show Oil and Fire as the next rounds.
---

## What happens if you miss the first shot?

At the gates of Mercy Crossing, the first two rounds in your revolver are **Oil** and **Fire**. Land both on the same enemy before the oil wears off and the explosion catches nearby enemies. Miss with Oil and the Fire round still burns its target, but you lose the explosion.

You can rotate past a loaded round with Q or E while dodging. I put the next two rounds beside the crosshair so players can keep aiming while they decide. The numbered cylinder at the bottom shows all six slots, including the ones they’ve spent.

## Predicting the next six shots

Between fights, players can replace a round and rearrange the cylinder. In the example below, **Split** takes up slot four. Pulling the trigger there sends nothing out of the barrel. Instead, the Standard round in slot five fires three projectiles.

<a href="/six-left-loadout.webp" aria-label="View the full-size cylinder setup"><img src="/six-left-loadout.webp" width="1280" height="720" loading="lazy" alt="The reward screen previews Split in slot four and three Standard projectiles in slot five." /></a>

The tricky case is putting Split in the last slot. The cylinder empties and reloads, but the next attack still has to split. **Reverse** can also change the firing order, and **Echo** repeats the last attack. Reading the slot icons from left to right would give players the wrong answer.

I kept the cylinder rules in plain C#. The preview copies the live state into a reusable second cylinder and calls the same `TryFire` method as combat. A test starts from each of the six slots and checks the prediction against the actual shot across two cycles. It also checks that looking ahead never spends a round or moves the live cylinder.

## Giving the Sheriff a tell

The Sheriff fires six times, then takes 2.5 seconds to reload. Each time he aims, the warning line locks onto the player’s position for a quarter of a second. Stepping aside after the line appears lets the player dodge and line up a counterattack.

<a href="/six-left-sheriff.webp" aria-label="View the full-size Sheriff duel"><img src="/six-left-sheriff.webp" width="1280" height="720" loading="lazy" alt="Three warning lines fan out from the Sheriff on the second shot of a six-shot volley at the station." /></a>

Below half health, the Sheriff fires a three-way spread on every even shot. I check his health at the start of each volley. If a hit takes him below half health on shot three, he finishes the pattern the player has already learned. The spread starts after the reload.

## Testing combat in Unity and WebGL

I separated the C# rules from Unity’s input, physics, and rendering. Combat advances in 10 ms steps, and the projectile pool starts with 24 reusable objects. That let me test the firing order independently and check the Sheriff’s timing in a running scene.

The recorded Unity test run passed **39 EditMode tests and 37 PlayMode tests**. In a separate 60-second automated run of the local WebGL build, the profiler recorded 149 shots and a **14 ms 95th-percentile frame time** at 960 × 540 in Chrome on an RTX 3050 laptop. The firing code allocated zero managed bytes during that sample, though other parts of the game still allocated memory.
