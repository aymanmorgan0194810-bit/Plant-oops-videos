# CURRENT SERIES (updated 23 Dec 2026 with Ayman)
This section wins over everything below it where they differ.

PLANET ISLAND IS ON HOLD (23 Dec 2026): Ayman watched it and does not like it. Never upload 016 to 025, and do not make season 2 or anything else with that cast, unless he says so. The pizza episodes 009 to 015 go on as planned.

THE NEW SERIES IS 'INSIDE YOUR BODY' (Ayman, 23 Dec: 'I love this series', then 'Can u make 10 videos'). 026 to 035 (files Body_01 to Body_10) are made, checked and READY: one a day from 30 Dec to 8 Jan, first READY row of LOG.md, do not make them again. From 9 Jan every new episode is one more of this series, same man, voice and look, unless the numbers or Ayman say otherwise; this replaces the topic table of PLAN_23.md (its weekly reviews and dates stay).

How a Body episode is built: `script.json` (8 short lines), `cues.py` (kit/drama.py plus sounds at exact moments), `scene3d.js` = `play({hi, shots:[8 functions]})`. `kit/body.js`: the man with the glass head and glass torso (dress('torso') or 'pj'), organs OR, setWater, paint, face, arms, tunnel, cells, dots, pool, tag, big, day. `kit/parts.js`: characters and sets (KID kidney, HT heart, EB eyeball, TE teeth, BA bacteria, JO joint, MO mouth, mkHand, mkGlass, mkCarrot, SEA, ecg, pill). Always look at the stills sheet before the video. Facts from a search, sources in LOG.md; nothing that teaches self-harm, extreme fasting or drugs.


## 1. 23 to 29 Dec: upload the 7 pizza episodes that are READY
009 Mercury (23 Dec) - 010 Mars (24) - 011 Jupiter (Fri 25, 23:00) - 012 Saturn (26) - 013 Uranus (27) - 014 Neptune (28) - 015 Pluto (29). They were made and checked on 23 Dec, and Ayman has the files. Do NOT make them again. Each day: take the first row in LOG.md that says READY, NOT UPLOADED; check that the channel does not have it; upload the mp4 in the repo root with the text in `episodes/NNN/upload.md`; put the id and date in LOG.md. Windsor allows 1 YouTube upload a day (resets 10:00 Cairo). If a day was missed, the others move back by a day, and so does the plan.

## 2. 30 Dec to 8 Jan: INSIDE YOUR BODY, READY
026 to 035. Upload the first READY row of LOG.md each day, never two on one day.

## 3. From 9 Jan: more INSIDE YOUR BODY
One new episode a day from 036. Quality bar: 026 to 035.

### Planet Island: how an episode is built
`kit/island.js` holds the island, the confession booth, 17 characters (sun, pluto, mercury, venus, earth, moon, mars, jupiter, saturn, uranus, neptune, nine, eris, ceres, makemake, haumea, hole), moods (happy smug angry shock sad cry sus dark scared), arm poses, props and shots (solo, duo, tower, boss, group; sets isle, night, booth, space, dark). An episode is only `script.json` (who, say, caps, gap, sid, pitch, speed, sfx, mood) and a list of shots in `scene3d.js`: copy 021 or 025. `cues.py` is one line: `exec(open('kit/drama.py').read())`. Lips move by themselves with the voice. Voices per character: see any script.json; keep them the same.

## How (3D)
1. `bash kit/setup.sh`. New folder episodes/NNN with `script.json`, `cues.py`, `scene3d.js`.
2. `scene3d.js` imports from `kit/world3d.js`: the guy (G, gE eyes, gM mouth, lA rA arms), pizza (pz, mkPizza, looks good/burnt/frozen/sandy/stinky), box (Z, lid), scooter (V, ride()), clouds, platform, terrain, smoke, sparkle, review(), thermo(), badge(), door() with doorCam() for frame 1 and finale() for the last shot, start(). Read 009 to 015 for examples. Not every episode needs the door, the scooter or the review: the other formats need their own shape. 008 is older and does not use it.
3. `python3 kit/voice.py episodes/NNN`: HEARD must match SAID. For "OOV word skipped", add the word's sounds to `kit/setup.sh`.
4. `python3 kit/film3d.py NNN still`, LOOK at `out/sheet.jpg`: faces visible, no text over a face, nothing cut off, colours not muddy. Fix and look again.
5. `cues.py` starts with `exec(open('kit/sfx3d.py').read())`, and sets BPM and KEY. `python3 kit/mix.py episodes/NNN`, `python3 kit/film3d.py NNN video` (about 4 minutes), look at frames of `out/final.mp4`.
6. No planet photo textures unless the licence is known. A cartoon guy may survive; the science around him must be right. Say "about" or "could" where it is due.

---

# Planet Oops: how an episode is made

English science Shorts. Flat cartoon look, "what if Earth made one tiny mistake?", dry humour, every episode ends with the planet and "Oops".

## Steps
1. `bash kit/setup.sh` (voice model; about 3 minutes in a fresh workspace).
2. Copy `episodes/001` to the next number. Rewrite `script.json`, `scenes.js`, `cues.py`.
   - `script.json`: one entry per spoken line. `say`, `caps` = [caption, weight by spoken length], `gap` after it, `speed`.
   - `scenes.js`: `S` holds ONE function per line, drawn with `kit/lib.js` on a 1080x1920 canvas. Captions own y 250-560: draw nothing important there. Keep the bottom 220 px and the right 120 px free of text.
   - `cues.py`: when the music stops, and the sound effects. `sc[i]` is the start of scene i.
3. `python3 kit/voice.py episodes/NNN` speaks and transcribes each line. HEARD must match SAID; reword a line that does not.
4. `python3 kit/film.py NNN still`, then LOOK at `out/sheet.jpg`. Fix overlaps, cut-off text, empty frames, captions over objects.
5. `python3 kit/mix.py episodes/NNN`, then `python3 kit/film.py NNN video`. Look at frames of `out/final.mp4` once.
6. Copy it to the repo root as `Planet_Oops_NN_Short_Title.mp4`, commit, push to `claude/videos`.

## Quality bar
- 25 to 40 seconds. The question is in the first 2 seconds, with movement from frame 1. 1 idea an episode.
- Check every number with a web search in 2 good sources (NASA, NOAA, universities, encyclopedias). Write them in LOG.md. No number without a source. If the science is debated, say "could".
- Each episode needs new scenes and a new visual gag, not 001 with other words: YouTube does not pay for template videos. Reuse the characters, colours and ending only.
- Original drawings and the kit's own music only. No logos, brands, film or game characters, real people, or footage.
- No gore, no fear about real current events, no medical advice, no politics.
- Title under 60 characters with #shorts. Description: 2 short lines that ask the viewer something, 3 to 5 hashtags.

## Ideas (take the first unused one; add better ones that the numbers suggest)
1. USED (002). What happens if you jump out of a moving car, like in GTA 6? (physics; say clearly do not try it; no game art)
**USED (003), made 2026-12-17:**
- What if you jumped into a hole through Earth? About 25 s. Beats: (1) he jumps in at frame 1; (2) he speeds up past Earth's layers, dinosaurs watch him; (3) weightless at the centre, but his speed carries him on; (4) surprise: after about 40 minutes he pops out on the other side, waves to a penguin, and falls back in; (5) back and forth forever, "Oops", and the last frame runs into the first. Ask "Where would YOU come out?" in the description. Confirm all numbers in 2 sources first; say that air and heat are ignored.
- Opening (approved by Ayman): frame 1 shows him ALREADY falling at speed, the question spoken over it within the first 2 seconds. No digging, no standing at the edge, no set-up. This replaces beat 1. Put a new visual event in each of seconds 1, 2, 3 and 5. Reason: on TikTok 001 kept 82% at 1 s, 62% at 3 s, 51% at 6 s and 25% at the end. For the loop, the last frame must show him falling again, matching frame 1.

2. USED (004), made 2026-12-18. What if you fell into Jupiter?
3. USED (005), made 2026-12-19. What if the Moon vanished tonight?
4. What if Earth lost its oxygen for 5 seconds?
6. What if all the ice melted overnight?
7. USED (007), made 2026-12-21. What if Earth had rings like Saturn?
8. USED (006), made 2026-12-20. What if the Sun went out? (8 minutes 20 seconds)
9. What if everyone on Earth jumped at once?
10. What if gravity doubled for one minute?
11. What if a teaspoon of neutron star landed on your table?
12. What if Earth had two moons?

Voice tip: the voice model skips words that it does not know ("GTA", "that's"; "minutes" is fixed in kit/setup.sh, add others there the same way). Look for "OOV word skipped" in the voice.py output; spell letters as "gee tee eh".

# Growth plan
No one can promise a viral video. The aim is many good attempts, and learning from each.

## Schedule
- 1 Short a day. Public at 22:00 Cairo (3 pm New York). Fridays at 23:00 Cairo (4 pm New York).
- From episode 15 on: if the numbers are flat, test 18:30 Cairo on alternate days for 2 weeks and keep the better slot. YouTube itself says that the hour is not a ranking factor, so quality comes first.

## What each Short must do
- Frame 1 moves and shows the disaster or the question. No greeting, no logo intro.
- A new visual or fact every 2 to 4 seconds. The surprise sits at about 70% of the length.
- The end runs into the start, so that a replay feels natural. No "subscribe" speech.
- The description asks 1 question that is easy to answer ("Equator or North Pole?").

## Learning loop
- Daily: views, average_view_percentage and subscribers_gained for each Short.
- Sunday review in LOG.md: best 2 and worst 2, the likely reason (topic, hook, length), and 1 thing to change next week.
- Average percentage viewed under 70%: shorten to 20 to 28 seconds and rewrite the first line.
- A Short with 3 times the channel's median views: make a true sequel within 3 days (same topic, new question, new scenes).
- Judge the channel at 30 Shorts, not at 5. Never delete and upload again to "retry".
- No bought views, sub4sub, comment bots or misleading titles.
