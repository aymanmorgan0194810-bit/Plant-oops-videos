# CURRENT SERIES: "Pizza to every planet" (agreed with Ayman on 22 Dec 2026)
This section wins over everything below it where they differ.

The red delivery guy takes a pizza to a different world in each episode, and a REAL fact of that world ruins it. 008 (Venus) is the quality bar: watch its frames first. Real-looking 3D light and shadow, cute characters.

## Order, one a day
008 Venus (video finished; see UPLOAD FIRST) - 009 Mercury - 010 Mars - 011 Jupiter - 012 Saturn - 013 Uranus - 014 Neptune - 015 Pluto. After 015 stop the series and compare (see below).

UPLOAD FIRST: while the 008 row in LOG.md says NOT UPLOADED, that day's episode IS 008. Do not make a new one: check that the channel does not have it yet, then upload `Planet_Oops_08_Pizza_To_Venus.mp4` as it is, with the title and description in `episodes/008/upload.md`, for 22:00 Cairo that day, put its id and date in LOG.md, and send Ayman the mp4 and the TikTok caption from that same file. Windsor allows 1 YouTube upload a day (resets at midnight Pacific, 10:00 Cairo), so never use the day's upload for anything else.

## Every episode has
1. Frame 1 = the ruined pizza at the customer's door, big and clear with the sound off, the guy shocked. The line: "This pizza was delivered to ...".
2. Then how it happened: 2 or 3 real facts of that world, each one a visible event, not a label. 14 to 20 seconds.
3. A short happy moment, or hope, just before the disaster.
4. A new local customer with a funny look that fits the world, a phone with ONE STAR and a review of 1 to 3 words, a new joke every time ("Too crispy" is used).
5. "Oops!", and the last frame matches frame 1, so it loops.
New sets, colours, customer, camera moves and jokes each time. Reuse only the guy, the cap, the box, the scooter and the review. If two episodes could be swapped without anyone noticing, make it again.
Other channels have made pizza-in-space videos: do not copy them. Our edge is the character, the joke and the picture.

## Facts
Confirm each number in 2 good sources (NASA first). Gas giants have no ground: he falls, he never lands. Say "about" or "could" where it is due. A cartoon guy may survive; the science around him must be right.

## How (3D)
1. `bash kit/setup.sh`, copy `episodes/008` to the next number, rewrite `script.json`, `scene3d.js`, `cues.py`.
2. `python3 kit/voice.py episodes/NNN`: HEARD must match SAID. For "OOV word skipped", add the word's sounds to `kit/setup.sh`, spelled like its stem in the lexicon.
3. `python3 kit/film3d.py NNN still`, LOOK at `out/sheet.jpg`: both faces visible, no caption over a face, no counter over the action, smoke soft, colours not muddy. Fix and look again.
4. `python3 kit/mix.py episodes/NNN`, `python3 kit/film3d.py NNN video`, look at frames of `out/final.mp4`.
5. Use no planet photo textures unless the licence is known (NASA, or CC BY with credit in the description).

## After 015
In LOG.md compare 008 to 015 with 001 to 007: median views, average viewed, "stayed to watch" (43% before the series, from Ayman's screenshot of 19 Dec). A hit = 3 times the channel's median. Tell Ayman plainly if it did not work, and propose the next step. Until he answers, go on with new worlds (the Moon, Titan, Io, the Sun).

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
