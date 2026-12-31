// Playful mix: score.wav (pizzicato detective groove, from scripts/gen-toy-audio.mjs), the narration, and toy SFX on every beat.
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
  const [a, b, c, d, e, g, t, m, z] = (["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"] as SceneId[]).map(A);
  // s1 lens hunt, reveal
  [0, 1, 2, 3, 4].forEach((i) => h((i * (a.sent(1) - 5)) / 5 + 3, "whoosh.wav", 0.16)); h(a.sent(1) - 34, "rise.wav", 0.3); h(a.sent(1) - 3, "tada.wav", 0.5); h(a.sent(1) - 3, "thump.wav", 0.6);
  h(b.base, "zoom.wav", 0.4); h(b.cue("6.3") - 6, "count.wav", 0.3); h(b.cue("8,213") - 4, "shimmer.wav", 0.4);
  h(c.base, "boing.wav", 0.3); h(c.base + 12, "snore.wav", 0.3); for (let i = 0; i < 4; i++) h(c.base + i * 11, "step.wav", 0.14); h(c.cue("16") - 6, "thump.wav", 0.5); for (let i = 0; i < 8; i++) h(c.cue("16") - 3 + i * 2.4, "pop.wav", 0.2); h(c.cue("16") + 15, "clang.wav", 0.45); h(c.sent(2) - 4, "whoosh.wav", 0.4); h(c.cue("right") - 4, "pop.wav", 0.35); h(c.cue("right") + 1, "pop.wav", 0.35); h(c.cue("right") + 6, "pop.wav", 0.35);
  h(d.base + 4, "rain.wav", 0.4); [0, 1, 2].forEach((i) => h(d.cue("Zero.", i) - 4, "ding.wav", 0.4)); h(d.cue("Every") - 4, "whoosh.wav", 0.3); h(d.cue("transfers,") - 10, "rain.wav", 0.4); h(d.cue("transfers,"), "thump.wav", 0.4); h(d.cue("outs.") - 10, "rain.wav", 0.4); h(d.cue("outs."), "thump.wav", 0.4);
  h(e.base, "pop.wav", 0.35); h(e.base + 5, "pop.wav", 0.35); h(e.base + 10, "pop.wav", 0.35); h(e.cue("Move") - 3, "boing.wav", 0.4); h(e.cue("Move") + 16, "coins.wav", 0.35); h(e.cue("turn") - 4, "boing.wav", 0.4); h(e.cue("turn") + 14, "coins.wav", 0.45);
  h(g.base, "rain.wav", 0.25); h(g.cue("1,400") - 4, "pop.wav", 0.45); h(g.cue("thief.") - 14, "tada.wav", 0.25); h(g.sent(2) - 6, "slide.wav", 0.4); h(g.cue("6!") - 12, "tada.wav", 0.45); h(g.cue("6!") - 3, "thump.wav", 0.5); h(g.sent(3) - 4, "whoosh.wav", 0.3); h(g.cue("Everyone") - 2, "slide.wav", 0.4); h(g.cue("Everyone") + 18, "snore.wav", 0.35);
  h(t.base, "boing.wav", 0.3); for (let i = 0; i < 9; i++) h(t.cue("Call") + i * 11.5, "stamp.wav", 0.26); h(t.cue("99.87%") - 5, "count.wav", 0.35); h(t.cue("nobody.") - 4, "wahwah.wav", 0.5); h(t.cue("nobody.") - 4, "thump.wav", 0.6);
  for (let i = 0; i < 12; i++) h(m.base + 6 + i * 3.5, "pop.wav", 0.24); h(m.sent(1) - 4, "slide.wav", 0.3); h(m.sent(1) + 2, "rise.wav", 0.3); h(m.cue("16.") - 3, "tada.wav", 0.5); h(m.cue("16.") - 3, "thump.wav", 0.6);
  h(z.base, "boing.wav", 0.3); h(z.cue("YouTube") - 5, "tada.wav", 0.35); h(z.sent(1) - 4, "whoosh.wav", 0.35); h(z.cue("98%") - 5, "ding.wav", 0.4); h(z.cue("not") - 3, "ding.wav", 0.4); h(z.sent(2) - 4, "whoosh.wav", 0.35); h(z.cue("miss"), "stamp.wav", 0.5); h(z.cue("miss") + 4, "shimmer.wav", 0.45);
  return hits;
};

export const SoundTrack: React.FC = () => {
  const { fps } = useVideoConfig();
  const hits = useHits();
  return (
    <>
      <Audio src={staticFile("audio/score.wav")} volume={0.4} />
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
