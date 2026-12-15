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
1. What happens if you jump out of a moving car, like in GTA 6? (physics; say clearly do not try it; no game art)
2. What if you fell into Jupiter?
3. What if the Moon vanished tonight?
4. What if Earth lost its oxygen for 5 seconds?
5. What if you dug a hole through the Earth and jumped in?
6. What if all the ice melted overnight?
7. What if Earth had rings like Saturn?
8. What if the Sun went out? (8 minutes 20 seconds)
9. What if everyone on Earth jumped at once?
10. What if gravity doubled for one minute?
11. What if a teaspoon of neutron star landed on your table?
12. What if Earth had two moons?
