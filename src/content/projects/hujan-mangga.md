---
title: Hujan Mangga
summary: Slide or tilt to catch mangoes in a sack. You can afford two misses, but a single branch ends the run.
challenge: "When the score crosses a threshold, faster new items could catch up with older items already falling."
decision: "I made every falling item read the same speed multiplier each frame and adjusted the spawn interval separately."
outcome: "At 40 points, items speed up together to 1.4×. The gap between a mango and a nearby branch stays intact."
year: "2025"
role: Game Programmer (Gameplay Mechanics)
note: I worked on this game as part of a team during my internship. PT. Kreatif Maju Bersama published it on Google Play.
stack: [Unity 6, "C#", Android]
order: 5
cover: /hujan-mangga-cover.jpg
gameplay:
  src: /hujan-mangga-gameplay.mp4
  alt: The player slides the sack between falling mangoes, catches a multiplier and collects coins.
links:
  googlePlay: https://play.google.com/store/apps/details?id=hujanmangga.kreatifmaju.com
gallery:
  - src: /hujan-mangga-1.webp
    alt: A boy holds a sack under a mango tree.
  - src: /hujan-mangga-2.webp
    alt: Mangoes fall toward the open sack.
  - src: /hujan-mangga-3.webp
    alt: A branch falls alongside the mangoes.
---

## When to let a mango go

A mango is falling just ahead of a branch. With three hearts left, I’d let the fruit drop. With one heart left, I have to catch it and move out of the way before the branch reaches the sack.

I programmed two ways a run can end. A mango that falls past the bottom costs one heart, so the third miss ends the game. Catching a branch ends it immediately, even with all three hearts. Coins and power-ups can fall past safely.

## Steering the sack

I worked on a controller that supports both touch and tilt. While a finger is on the playfield, the sack follows its horizontal position. Lift that finger and the controller reads the phone’s accelerometer. Both inputs share the same movement limits, so switching between them keeps the sack inside the playfield.

## What happens at 40 points

I used the score to control both how fast items fall and how often new ones appear.

| Score | Fall speed | Spawn interval |
| :--- | ---: | ---: |
| 0–9 | 1× | 1.0 s |
| 10–39 | 1.2× | 0.9 s |
| 40–69 | 1.4× | 0.7 s |
| 70–99 | 1.6× | 0.5 s |
| 100+ | 1.8× | 0.3 s |

Each falling item reads the current speed multiplier every frame. When a catch takes the score from 39 to 40, the mango and branch already above the sack speed up together. The gap between them stays the same, but the player has less time to react.

**Double Score** applies to the next five scoring catches. A mango earns two points and a three-point bonus earns six. I tracked coins separately so picking one up never spends a double-score catch.
