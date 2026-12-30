// Suspense mix: score.wav (drone + pulses, from scripts/gen-heist-audio.mjs), the narration, and SFX on the story beats.
import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { sceneRange, sceneTiming, SceneId, voCues } from "./timing";

type Hit = { at: number; file: string; vol: number };
const useHits = (): Hit[] => {
  const { fps } = useVideoConfig();
  const A = (id: SceneId) => {
    const base = sceneRange(fps, id).from;
    const t = sceneTiming(fps, id);
    return { base, sent: (i: number) => base + t.sent(i).from, cue: (tok: string, n = 0) => base + t.cue(tok, n), cueS: (i: number, tok: string) => base + t.cueS(i, tok) };
  };
  const hits: Hit[] = [];
  const h = (at: number, file: string, vol: number) => hits.push({ at, file, vol });
  const s1 = A("s1"), s2 = A("s2"), s3 = A("s3"), s4 = A("s4"), s5 = A("s5"), s6 = A("s6"), s7 = A("s7"), s8 = A("s8"), s9 = A("s10"), s10 = A("s11"), al = A("s9");
  h(0, "boom.wav", 0.5);
  h(s1.sent(1) + 18, "buzz.wav", 0.5);
  h(s1.cue("isn't") - 4, "buzz.wav", 0.6);
  h(s2.base, "glitch.wav", 0.35);
  h(s2.cue("1000") - 6, "swoosh.wav", 0.35);
  for (let k = 0; k < 4; k++) h(s2.cue("PIN.") - 4 + k * 3, "key.wav", 0.35);
  for (let k = 0; k < 4; k++) h(s2.cue("OTP.") - 4 + k * 3, "key.wav", 0.35);
  h(s2.cue("Except") - 20, "riser.wav", 0.45);
  h(s3.cue("BLOCKED.") - 2, "slam.wav", 0.8);
  h(s3.cue("BLOCKED.") + 26, "buzz.wav", 0.5);
  h(s3.sent(1) - 6, "boom.wav", 0.55);
  h(s3.sent(1) - 6, "glitch.wav", 0.4);
  [s4, s5, s6, s7, s8, al, s9, s10].forEach((s) => h(s.base, "glitch.wav", 0.3));
  ["Chai", "Swiggy", "metro,", "habits,"].forEach((w) => h(s4.cue(w) - 4, "blip.wav", 0.3));
  h(s4.cue("pattern.") - 6, "swell.wav", 0.35);
  [s5.cueS(1, "3."), s5.cueS(2, "1,000"), s5.cueS(3, "1."), s5.cueS(4, "1,000×")].forEach((t) => { h(t - 4, "type.wav", 0.35); h(t + 6, "thud.wav", 0.55); });
  h(s5.cueS(4, "1,000×") + 34, "blip.wav", 0.3);
  h(s6.cue("250,") - 4, "blip.wav", 0.3);
  h(s6.cue("120.") - 4, "swoosh.wav", 0.25);
  h(s6.cue("₹2,50,000") - 4, "swoosh.wav", 0.4);
  h(s6.cue("2,000") - 4, "thud.wav", 0.5);
  h(s6.cue("impossible.") - 2, "slam.wav", 0.55);
  h(s7.cue("gradient") - 6, "swell.wav", 0.3);
  for (let k = 0; k < 6; k++) h(s7.cue("trained") + 2 + k * 5, "key.wav", 0.25);
  h(s7.cue("supervised") - 4, "blip.wav", 0.35);
  h(s7.cue("probability") - 8, "swoosh.wav", 0.3);
  h(s7.cue("0.97.") - 6, "tick.wav", 0.5);
  h(s7.cue("BLOCKED.") - 2, "slam.wav", 0.75);
  h(s7.cue("100") - 4, "click.wav", 0.4);
  h(s8.cue("0.17%") - 4, "alarm.wav", 0.25);
  h(s8.cue("99.8%") - 4, "swell.wav", 0.3);
  h(s8.cue("useless.") - 2, "slam.wav", 0.6);
  h(s8.sent(4) - 6, "glitch.wav", 0.35);
  h(s8.cue("far") + 14, "alarm.wav", 0.3);
  [1, 3, 5, 7].forEach((i) => { h(al.sent(i) - 6, "swoosh.wav", 0.3); h(al.sent(i) - 2, "thud.wav", 0.45); });
  for (let k = 0; k < 6; k++) h(al.sent(2) + 20 + k * 10, "tick.wav", 0.22);
  h(al.cue("2.") - 2, "alarm.wav", 0.25);
  h(al.cue("huge:") - 2, "slam.wav", 0.4);
  h(al.cue("flagged.") - 2, "alarm.wav", 0.3);
  h(s9.cue("strict,") - 6, "swoosh.wav", 0.3);
  h(s9.cue("strict,") + 6, "thud.wav", 0.45);
  h(s9.cue("loose,") - 6, "swoosh.wav", 0.3);
  h(s9.cue("loose,") + 6, "thud.wav", 0.45);
  h(s9.cue("Precision:") - 4, "boom.wav", 0.35);
  h(s9.cue("Recall:") - 4, "thud.wav", 0.45);
  h(s10.cue("follow") + 10, "click.wav", 0.5);
  return hits;
};

export const SoundTrack: React.FC = () => {
  const { fps } = useVideoConfig();
  const hits = useHits();
  return (
    <>
      <Audio src={staticFile("audio/score.wav")} volume={0.55} />
      {voCues(fps).map((c) => (
        <Sequence key={c.id} from={c.from} layout="none">
          <Audio src={staticFile(`vo/${c.id}.wav`)} volume={1} />
        </Sequence>
      ))}
      {hits.map((x, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(x.at))} layout="none">
          <Audio src={staticFile(`audio/${x.file}`)} volume={x.vol} />
        </Sequence>
      ))}
    </>
  );
};
