# Pandas Puzzle #1 (sum() on a text column)

A ~32 s "guess the output" puzzle in the code-editor format (same template as `sql-puzzle-avg-null/`).

- **Deliverables** (in `out/`, gitignored): the mp4 (1080×1920, 30 fps, −14 LUFS), the cover PNG and the .srt.
- **Template:** `src/Puzzle.tsx` is generic. All the puzzle content (table, code tokens, options, answer, why line, fix, cues) lives in `src/puzzle.ts`, so a new puzzle = copy this folder, edit `puzzle.ts` + `scripts/voiceover.json`, rebuild.
- **Script:** see `scripts/voiceover.json` (hook → options + 3-2-1 countdown → reveal + why + fix → share/follow).
- **Rebuild:** `$SP/venv/bin/python scripts/gen-voice.py --model $SP/models/kokoro --whisper $SP/models/whisper-small-en && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
