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
  const s1 = A("s1"), s2 = A("s2"), s3 = A("s3"), s4 = A("s4"), s5 = A("s5"), s6 = A("s6"), s7 = A("s7"), s8 = A("s8"), s9 = A("s9"), s10 = A("s10");
  h(0, "boom.wav", 0.45);
  h(s1.sent(1) - 4, "thud.wav", 0.55);
  h(s1.cue("16.") - 2, "slam.wav", 0.6);
  for (let k = 0; k < 4; k++) h(s1.sent(3) + 10 + k * 6, "blip.wav", 0.25);
  [s2, s3, s4, s5, s6, s7, s8, s9, s10].forEach((s) => h(s.base, "glitch.wav", 0.25));
  for (let k = 0; k < 12; k++) h(s2.sent(1) + Math.round(k * 9.5), "tick.wav", 0.2);
  h(s2.sent(2) - 4, "swell.wav", 0.3);
  h(s3.base + 4, "swoosh.wav", 0.3);
  const typeAt = [s4.base + 10, s4.cue("read") - 2, s4.cue("df.shape") - 4, s5.base + 6, s6.cue("df.isnull().sum()") - 6, s7.cue("value_counts()") - 6, s8.cue("group") - 4];
  typeAt.forEach((t) => h(t, "type.wav", 0.3));
  h(s4.cue("6,362,620") - 4, "thud.wav", 0.5);
  ["step", "type", "amount", "nameOrig", "nameDest", "isFraud"].forEach((w) => h(s5.cue(w) - 4, "blip.wav", 0.25));
  h(s5.sent(5) - 4, "riser.wav", 0.3);
  h(s5.sent(6) - 2, "slam.wav", 0.55);
  h(s6.sent(1), "swell.wav", 0.3);
  h(s7.sent(1) - 2, "thud.wav", 0.45);
  h(s7.cue("0.13%.") - 4, "slam.wav", 0.45);
  h(s7.sent(3) - 4, "swoosh.wav", 0.3);
  h(s7.cue("imbalance.") - 4, "slam.wav", 0.55);
  ["Payment:", "Debit:"].forEach((w) => h(s8.cue(w) - 4, "click.wav", 0.3));
  h(s8.cue("Cash") - 4, "click.wav", 0.3);
  h(s8.cue("Transfer:") - 4, "thud.wav", 0.5);
  h(s8.cue("out:") - 4, "thud.wav", 0.5);
  h(s8.sent(3) + 20, "swoosh.wav", 0.35);
  h(s9.cue("flags") - 6, "type.wav", 0.3);
  h(s9.cue("16.") - 4, "slam.wav", 0.55);
  h(s9.sent(2) + 14, "slam.wav", 0.6);
  ["A:", "B:", "C:", "D:"].forEach((w) => h(s10.cue(w) - 4, "blip.wav", 0.3));
  h(s10.sent(1) - 4, "riser.wav", 0.35);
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
