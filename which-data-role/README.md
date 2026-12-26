# Which data role should you become? (career cheat sheet)

A ~79 s "Which ___?" decision guide (the format of the two hits, `ml-algorithms/` and `which-test/`), aimed at the broadest audience: everyone choosing a data career.

- **Deliverables** (in `out/`): `Which_Data_Role.mp4`, `Which_Data_Role_Cover.png`, `.srt`.
- **Engine:** the data-driven cheat-sheet engine from batch 16–30 (`src/scenes/Scenes.tsx`); the content lives in `src/data.json` and `scripts/voiceover.json`.
- **Storyboard:** hook with all 4 roles on screen from 0–2 s, then analyst, scientist, engineer and ML engineer (tools, an everyday example, a pro and a con), then the rule "pick by what you enjoy" (save moment), then share + follow.
- **Accuracy:** role definitions are typical in Indian industry; titles overlap between companies. No salary figures, on purpose.
- **Rebuild:** `$SP/venv/bin/python scripts/gen-voice.py --model $SP/models/kokoro --whisper $SP/models/whisper-small-en && BROWSER=<chrome-headless-shell> bash scripts/build.sh`
