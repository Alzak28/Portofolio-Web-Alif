---
title: Mandor Kue
summary: Help a gingerbread worker build a tower of cakes. Jump over each incoming edge and land on top to stop the next layer in place.
challenge: "After a collision, putting the worker back on the tower could expose them to the same obstacle twice."
decision: "I saved the current speed, stopped incoming objects and removed the obstacle when the player tapped to continue."
outcome: "Second Chance restores the worker above the existing stack and resumes the run at its previous speed."
year: "2025"
role: Game Programmer (Gameplay Mechanics)
note: I worked on this game as part of a team during my internship. PT. Kreatif Maju Bersama published it on Google Play.
stack: [Unity 6, "C#", Android]
order: 6
cover: /mandor-kue-cover.jpg
gameplay:
  src: /mandor-kue-gameplay.mp4
  alt: The gingerbread worker jumps onto four cake layers and picks up Double Points.
links:
  googlePlay: https://play.google.com/store/apps/details?id=mandorkue.kreatifmaju.com
gallery:
  - src: /mandor-kue-1.webp
    alt: The Mandor Kue logo shows a chocolate cake in a hard hat.
  - src: /mandor-kue-2.webp
    alt: A gingerbread worker stands on a tall stack of cakes.
  - src: /mandor-kue-3.webp
    alt: The worker faces an incoming obstacle.
---

## A short hop or a full jump?

Jump too late and the edge of the incoming cake catches the worker. Jump too early and the worker can come back down before the cake slides underneath. I used the timing of a single touch to give players control over both takeoff and landing.

On touch-down, I reset the vertical speed of the worker’s `Rigidbody2D` and apply an upward impulse. Releasing during the climb **halves the remaining upward speed**. A quick tap produces a short hop. Holding through the ascent lets the worker reach the full height of the jump.

I kept the jump settings in a Unity `ScriptableObject`. That let me adjust how quickly the worker drops after reaching the peak without changing the takeoff force.

## One cake, one landing

Each cake has separate colliders on its top and sides. Landing on top stops the cake and awards points. A flag on that layer prevents a second landing from scoring again. The side colliders register a hit from the left or right.

I attached pickups to the moving cakes so they travel with each layer. Every fifth cake carries a coin. On other layers, the spawner checks for power-ups and stops after placing one. **Score Boost** adds 300 points immediately, while **Double Points** rewards the next four successful landings.

## Getting back on the tower

A second chance would be short-lived if the same obstacle could hit the worker again. I saved the current movement speed and stopped the incoming objects while the game waits for a tap.

On that tap, the game removes the object that caused the hit, restores the saved speed and places the worker back above the stack. The player gets one recovery and keeps the tower they built.
