---
title: Kamar 307
summary: Survive six phone calls in a Surabaya boarding house. In this first-person horror game, an impostor can mimic the previous tenant’s voice but can’t see your desk.
challenge: Halfway through the night, the rules on the desk start to change. How can players spot a lie when the caller and the note agree?
decision: I gave players a way to check each call against the room and kept the text on the note separate from the code that judges their actions.
outcome: All 24 Unity tests passed. An automated WebGL run answered all six calls and reached the Penghuni Lama ending without errors.
year: "2026"
role: Game developer
stack: [Unity 6, "C#", WebGL]
order: -1
links:
  itch: https://aliffathur.itch.io/kamar307
cover: /kamar-307.webp
gameplay:
  src: /kamar-307-gameplay.webm
  alt: The player reads a note, answers a phone call and turns off the light after three knocks.
screenshot: /kamar-307-window.webp
screenshotAlt: A silhouette appears outside the rain-streaked window at 3 a.m. An Indonesian caption points to the north window and shows 16 seconds remaining.
---

## A key or a glass?

At 3 a.m., the caller says, “Gelasmu kosong. Buka tirai, aku di luar.” Your glass is empty. Open the curtains, I’m outside.

<a href="/kamar-307-call.webp" aria-label="View the full-size phone call"><img src="/kamar-307-call.webp" width="1600" height="900" loading="lazy" alt="The caller mentions a glass while a brass key sits on the tray beside the phone." /></a>

There’s a **key** on the tray. I framed the phone, the tray and the caller’s words together so players can catch the mismatch before they hang up. The dialogue waits for them. Once they put the phone down, a shadow appears at the window.

## When the note changes

The fourth rule originally told players to close the curtains if they saw a shadow. Now it says to leave them open. The fresh ink gives the edit away, and a warning sewn into the curtain still reads “Jangan biarkan ia melihat” — don’t let it see.

<a href="/kamar-307-note.webp" aria-label="View the full-size note"><img src="/kamar-307-note.webp" width="1600" height="900" loading="lazy" alt="The fourth rule appears in reddish ink above a transcript of the caller asking for the curtains to be opened." /></a>

I store the altered lines in `NightSession`. Each time players open the note, `NoteView` starts from the six original rules and applies the changes for that night. Separately, `RuleEvaluator` checks the action against the event’s objective. Closing the curtains still works, even on the last frame of the countdown.

## Time to read under pressure

Players have 16 seconds to deal with the shadow. Pressing **Tab** freezes the countdown and brings up the note alongside the last call. Directional captions identify where disturbances come from so players can follow the clues with the sound off.

The Unity test run covered all three endings, including two restarts in a single Play Mode session. In a separate automated run of the local WebGL build, Chrome played through the whole night at 1280 × 720. After the ending, the test restarted twice and checked that the original note was back.
