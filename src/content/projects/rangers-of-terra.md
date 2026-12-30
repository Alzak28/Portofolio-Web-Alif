---
title: Rangers of Terra
summary: Spend mana on reinforcements or send Miners out for more. In this side-scrolling tower defense game, even a Ranger can turn against you.
challenge: "An explosion can reach one enemy through several colliders and a separate direct-target check."
decision: "I track the units hit by each blast in a set and apply damage only on the first match."
outcome: "One explosion damages each unit once. A second explosion can still hit the same unit."
year: "2025–2026"
role: Game programmer (team project)
stack:
  - Unity 6
  - C#
  - ScriptableObjects
  - WebGL
order: 1
gameplay:
  src: /rangers-of-terra-gameplay.mp4
  alt: Two Rangers switch from defense to attack, fight through the aliens and destroy their base.
links:
  itch: https://aliffathur.itch.io/rangers-of-terra
screenshot: /rangers-of-terra-gameplay.jpg
screenshotAlt: Rangers and Plasma fighting aliens on a city street in Attack mode, with mana and deployment costs shown below.
screenshotAspect: "16/9"
---

## Can you afford a third Ranger?

In the first level, you start with **300 mana**. Three Rangers at 100 each would spend it all. In the opening below, I deployed two Rangers and a Miner for 250. That leaves 50 mana and a decision to make while the first alien approaches. Should I hire another Miner or save for a third Ranger?

<a href="/rangers-of-terra-defend.webp" aria-label="Open the full-size level one screenshot"><img src="/rangers-of-terra-defend.webp" width="1920" height="1080" loading="lazy" alt="Two Rangers hold the base in Defend mode. The HUD shows one active Miner and 50 mana left." /></a>

My work on the team covered mining, combat behavior, and level configuration. I programmed the Miner to travel to a deposit, mine, return to base, and deliver its cargo. The player can only spend that mana after delivery. On level 1, the first trip brings the balance to 83. The second brings it to 116, enough to deploy that third Ranger.

**Defend** stops the squad’s advance while targeting and attack cooldowns keep running. **Attack** lets the Rangers push toward the alien base. Miners continue their trips under either command.

## Tuning four levels in one Unity scene

I used a `LevelData` ScriptableObject for each encounter. It supplies the starting mana, base health, mining settings, and available units. The deployment menu reads the same roster as the spawner, so a new level can change which units players see without needing a separate scene.

A Miner costs 50 mana in all four levels. Changing the yield changes how many deliveries it takes to earn that cost back.

| Level | Starting mana | Mana per trip | Trips to repay |
| :--- | ---: | ---: | ---: |
| 1 | 300 | 33 | 2 |
| 2 | 400 | 20 | 3 |
| 3 | 400 | 35 | 2 |
| 4 | 600 | 50 | 1 |

Trip count only tells part of the story. A Miner spends 10 seconds at the deposit in level 1 and just 2.5 seconds in level 2. Travel time also matters, so a smaller load can still reach the base sooner.

<a href="/rangers-of-terra-units.webp" aria-label="Open the full-size unit guide"><img src="/rangers-of-terra-units.webp" width="1920" height="1080" loading="lazy" alt="The unit guide shows five player units above four alien types, including the flying Mucusar and the mind-controlling Irxalla." /></a>

Level 2 also introduces a flying enemy. I paired it with **Plasma**, a ranged unit that can target both ground and air. The targeting code checks each attacker’s capabilities against the target’s movement type, so the matchup comes from the unit data.

## An enemy with zero attack damage

In level 4, Gravax spawns every 7.5 seconds and Irxalla every 20. I gave each enemy type its own timer so both can arrive on independent schedules. The timers only advance during play.

Irxalla deals **zero direct damage**. Its melee hit turns a friendly unit against the squad. A Ranger who was protecting the base a moment ago can now attack it.

<a href="/rangers-of-terra-irxalla.webp" aria-label="Open Irxalla’s full-size unit details"><img src="/rangers-of-terra-irxalla.webp" width="1920" height="1080" loading="lazy" alt="Irxalla’s in-game profile lists zero damage and 100 health and describes how it turns Rangers against their allies." /></a>

The difficult part was switching sides in the middle of a fight. I made the converted unit drop its old target, cancel its attack, and turn toward the player’s base. Its sprite turns purple. The remaining Rangers prioritize the nearest converted unit they can hit, so the front line can turn inward even while the player is pushing forward.

## One explosion, one hit per target

Kabooma’s blast uses `Physics2D.OverlapCircleAll` to find nearby colliders. It also checks the original target separately if it’s inside the blast radius. Both checks can find the same enemy, and one enemy can have multiple colliders.

I tracked the damage recipients in a `HashSet<IDamageable>` for each explosion. Both checks apply damage only when the set accepts a new entry. A second Kabooma gets its own set, so two separate blasts can still hit the same enemy.
