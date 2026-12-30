---
title: Puncak Keberanian
summary: Tap either side of the trunk to climb past branches. A long streak doubles the value of each step, but leaves less time to choose a side.
challenge: "If the obstacle pattern follows the current combo, losing a streak can make a late stretch of the climb too easy."
decision: "I used total score to set obstacle density and kept the combo timer separate."
outcome: "After 20,000 points, a new section can have five obstacles even when the multiplier resets to 1×."
year: "2025"
role: Game Programmer (Gameplay Mechanics)
note: I worked on this game as part of a team during my internship. PT. Kreatif Maju Bersama published it on Google Play.
stack: [Unity 6, "C#", Android]
order: 4
cover: /puncak-keberanian-cover.jpg
gameplay:
  src: /puncak-keberanian-gameplay.mp4
  alt: The climber switches sides to dodge branches and other climbers, reaching a combo of 24.
links:
  googlePlay: https://play.google.com/store/apps/details?id=puncakkeberanian.kreatifmaju.com
gallery:
  - src: /puncak-keberanian-1.webp
    alt: A climber on a tree beneath the Puncak Keberanian title.
  - src: /puncak-keberanian-2.webp
    alt: The climber dodges a branch with a combo of 10.
  - src: /puncak-keberanian-3.webp
    alt: Coins and a score bonus appear on opposite sides of the trunk.
---

## One tap, one step

Two branches in a row on the left? Tap the right half of the screen twice. Each tap picks a side and advances the climber one step, even if the climber is already on that side.

I kept the climber at a fixed height and moved the trunk down one step with each tap. When a section slips off the bottom, I move it above the highest section and place a fresh set of branches and pickups. That lets the same pieces of tree carry an entire run.

## Why the eleventh tap earns 120 points

The game scores a step before it increments the combo. Without pickups, the first ten steps earn 100 points each. The tenth unlocks a 1.2× multiplier, so **step eleven earns 120**.

| Streak | Multiplier | Next step |
| :--- | ---: | ---: |
| 0 | 1× | 100 |
| 10 | 1.2× | 120 |
| 20 | 1.4× | 140 |
| 50 | 2× | 200 |

Every 20 steps, the combo meter drains faster. Let it run out and the multiplier drops to 1×. The points you earned stay on the board.

## A harder climb at 15,000 points

I tied obstacle placement to the total score. At 15,000 points, each recycled section gets up to four obstacles. At 20,000, it can have five. Losing a streak high up the tree means rebuilding the multiplier on a harder stretch.

I also programmed two ways to earn extra points. **Bonus Point** awards 300 immediately. **Double Point** lasts four taps, so you can pause to read the branches without using up the bonus.
