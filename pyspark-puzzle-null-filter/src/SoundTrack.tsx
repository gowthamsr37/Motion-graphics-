// ADAPT FOR THIS VIDEO: copied from the reference project (house style). Keep the layer stack, look and mix; replace scene list, cues and cover text.
// Notebook mix: narration on top, the lo-fi score ducked under every line, and paper / pencil / marker SFX placed on the
// visual events (same word cues the scenes use, 2 frames early). A page-turn sound on every scene change.
import { PZ } from "./puzzle";
import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { CLAMP } from "./components/Motion";
import { theme } from "./theme";
import { sceneRange, sceneTiming, SceneId, voCues } from "./timing";

type Hit = { at: number; file: string; vol: number };
// this look's sound kit: the notebook SFX names map onto this style's sounds
export const SFX_MAP: Record<string, string> = { "scribble.wav": "whoosh.wav", "scribble-short.wav": "pop.wav", "page.wav": "whip.wav", "marker.wav": "sparkle.wav", "sticky.wav": "pop.wav", "tap.wav": "tick.wav" };

const useDuck = (open: number, ducked: number) => {
  const { fps } = useVideoConfig();
  const cues = voCues(fps);
  const ramp = Math.round(fps / 4);
  return (f: number) => {
    let d = 0;
    for (const c of cues) {
      const a = c.from - 3;
      const b = c.from + c.duration + 3;
      if (f < a - ramp || f > b + ramp) continue;
      d = Math.max(d, interpolate(f, [a - ramp, a, b, b + ramp], [0, 1, 1, 0], { easing: theme.ease.inOut, ...CLAMP }));
    }
    return interpolate(d, [0, 1], [open, ducked]);
  };
};

const useHits = (): Hit[] => {
  const { fps } = useVideoConfig();
  const hits: Hit[] = [];
  const A = (id: SceneId) => {
    const base = sceneRange(fps, id).from;
    const t = sceneTiming(fps, id);
    return { base, sent: (i: number) => ({ from: base + t.sent(i).from, to: base + t.sent(i).to }), cue: (tok: string) => base + t.cue(tok) };
  };
  const h = (at: number, file: string, vol: number) => hits.push({ at: at - 2, file, vol });
  const s1 = A("s1"), s2 = A("s2"), s3 = A("s3"), s4 = A("s4");
  // title card hit at frame 0
  h(2, "impact.wav", 0.32);
  h(8, "pop.wav", 0.22);
  // table slides in, query types
  const TABLE = s1.sent(1).from - 6, CODE = s1.sent(2).from - 10;
  h(TABLE - 12, "whoosh.wav", 0.22);
  for (let k = 0; k < 8; k++) h(CODE + 6 + k * 4, "click.wav", 0.12);
  // options pop in, countdown beeps
  const OPT = s2.sent(0).from - 4;
  [0, 1, 2, 3].forEach((i) => h(OPT + i * 4 - 14, `blip${i + 1}.wav`, 0.2));
  const CD0 = s2.sent(1).to + 6;
  [0, 1, 2].forEach((k) => h(CD0 + k * fps, k < 2 ? "beep.wav" : "beep-hi.wav", 0.32));
  // reveal
  const ANS = s3.sent(0).from + 2;
  h(ANS - 4, "ding.wav", 0.4);
  h(ANS + 2, "tada.wav", 0.32);
  h(ANS + 4, "confetti.wav", 0.22);
  h(s3.cue(PZ.cues.skip) - 16, "whip.wav", 0.24);
  h(s3.cue(PZ.cues.div) - 16, "pop.wav", 0.2);
  h(s3.cue(PZ.cues.fix) - 22, "sparkle.wav", 0.22);
  // end card
  const FOL = s4.cue("follow");
  h(s4.base + 2, "whoosh.wav", 0.24);
  h(FOL - 4, "pop.wav", 0.26);
  h(FOL + 10, "click.wav", 0.3);
  h(FOL + 14, "button.wav", 0.42);
  return hits;
};

export const SoundTrack: React.FC = () => {
  const { fps } = useVideoConfig();
  const music = useDuck(0.55, 0.2);
  const hits = useHits();
  return (
    <>
      <Audio src={staticFile("audio/score.wav")} volume={music} />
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
