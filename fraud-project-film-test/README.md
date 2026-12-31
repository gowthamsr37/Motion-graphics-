# Fraud project: realistic look test (43 s, 1920x1080)

A test of the "true-crime case file" style that would replace the toy cartoon look. User supplies AI photos (ChatGPT) with **blank screens**; everything on the screens is ours.

- `src/Plate.tsx`: photo + depth map -> moving camera (relief ray-march in WebGL), live canvases mapped onto the monitors behind people and hair (`add` = black monitor, `teal` = dark teal monitor, `multiply` = glowing wall screen), rain, alarm light, screen glow on faces, grain.
- `src/Film.tsx`: shots, monitor content, titles, captions. `scripts/voice.py`: narration (af_heart), Sam (am_puck, user picked voice B), captions, drone 22 dB under the voice. `scripts/build.sh`: renders 8 pieces, 2 at a time (one long render crashed the software 3D browser).
- `public/img/<name>.jpg` (2560x1440, Real-ESRGAN general x4v3 blended 60%) and `<name>_d.png` (Depth Anything V2 small).
- Every number comes from `../fraud-project-data`: 520 frauds, 8 caught by the old rule, $2,165,464 / $1,398,188 / $840,456, October 14 thefts, the marked rows. The story and data are made up and labelled so on screen.

Shots: city, hacker, 520 dots, meeting room, Mia, meeting room (3 answers), Sam, title. Faces never talk on camera.
