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
  const s1 = A("s1"), s2 = A("s2"), s3 = A("s3"), s4 = A("s4"), s5 = A("s5"), s6 = A("s6"), s7 = A("s7"), s8 = A("s8");
  h(0, "boom.wav", 0.5);
  h(s1.sent(1) + 18, "buzz.wav", 0.5);
  h(s1.cue("isn't") - 4, "buzz.wav", 0.6);
  h(s2.base, "glitch.wav", 0.35);
  h(s2.cue("1000") - 6, "swoosh.wav", 0.35);
  for (let k = 0; k < 4; k++) h(s2.cue("PIN") - 4 + k * 3, "key.wav", 0.35);
  for (let k = 0; k < 4; k++) h(s2.cue("OTP") - 4 + k * 3, "key.wav", 0.35);
  h(s2.cue("Except") - 20, "riser.wav", 0.45);
  h(s3.cue("BLOCKED.") - 2, "slam.wav", 0.8);
  h(s3.cue("BLOCKED.") + 26, "buzz.wav", 0.5);
  h(s3.sent(1) - 6, "boom.wav", 0.55);
  h(s3.sent(1) - 6, "glitch.wav", 0.4);
  [s4, s5, s6, s7, s8].forEach((s) => h(s.base, "glitch.wav", 0.3));
  ["Chai", "Swiggy", "metro,", "habits,"].forEach((w) => h(s4.cue(w) - 4, "blip.wav", 0.3));
  h(s4.cue("pattern.") - 6, "swell.wav", 0.35);
  [s5.cueS(1, "3"), s5.cue("city"), s5.cue("phone."), s5.cue("200×")].forEach((t) => { h(t - 4, "type.wav", 0.35); h(t + 6, "thud.wav", 0.55); });
  [s6.cue("01"), s6.cue("05"), s6.cue("097")].forEach((t, i) => h(t - 2, "tick.wav", 0.35 + i * 0.1));
  h(s6.cue("BLOCKED.") - 2, "slam.wav", 0.75);
  h(s6.sent(3) - 8, "glitch.wav", 0.35);
  h(s6.sent(3) + 6, "swoosh.wav", 0.35);
  h(s6.cue("flags") - 4, "alarm.wav", 0.35);
  h(s7.cue("strict,") - 6, "swoosh.wav", 0.3);
  h(s7.cue("strict,") + 6, "thud.wav", 0.45);
  h(s7.cue("loose,") - 6, "swoosh.wav", 0.3);
  h(s7.cue("loose,") + 6, "thud.wav", 0.45);
  h(s7.cue("balance") + 8, "boom.wav", 0.4);
  h(s8.cue("follow") + 10, "click.wav", 0.5);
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
