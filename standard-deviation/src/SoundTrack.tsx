// ADAPT FOR THIS VIDEO: copied from the reference project (house style). Keep the layer stack, look and mix; replace scene list, cues and cover text.
// Notebook mix: narration on top, the lo-fi score ducked under every line, and paper / pencil / marker SFX placed on the
// visual events (same word cues the scenes use, 2 frames early). A page-turn sound on every scene change.
import React from "react";
import { Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { CLAMP } from "./components/Motion";
import { theme } from "./theme";
import { SCENE_IDS, sceneRange, sceneTiming, SceneId, voCues } from "./timing";

type Hit = { at: number; file: string; vol: number };
// this look's sound kit: the notebook SFX names map onto this style's sounds
const SFX_MAP: Record<string, string> = { "scribble.wav": "whoosh.wav", "scribble-short.wav": "pop.wav", "page.wav": "whip.wav", "marker.wav": "sparkle.wav", "sticky.wav": "pop.wav", "tap.wav": "tick.wav" };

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
  const at = (id: SceneId) => {
    const base = sceneRange(fps, id).from;
    return (rel: number, file: string, vol: number) => hits.push({ at: base + rel - 2, file: SFX_MAP[file] ?? file, vol });
  };
  const T = (id: SceneId) => sceneTiming(fps, id);
  // page turns
  SCENE_IDS.slice(1).forEach((id) => at(id)(2, "page.wav", 0.32));

  { // S1 hook
    const s = T("s1"), h = at("s1");
    h(0, "impact.wav", 0.32);
    for (let k = 0; k < 5; k++) { h(s.cueS(1, "A") + k * 5, "tick.wav", 0.14); h(s.cueS(1, "B") + k * 5, "tick.wav", 0.14); }
    h(s.sent(2).from - 4, "glitch.wav", 0.2);
    h(s.cueS(2, "standard") - 4, "sparkle.wav", 0.26);
    h(s.cueS(2, "Save") - 4, "pop.wav", 0.18);
  }
  { // S2
    const s = T("s2"), h = at("s2");
    h(2, "stamp.wav", 0.2);
    h(s.cueS(1, "Small") - 2, "pop.wav", 0.22);
    h(s.cueS(1, "Big") - 2, "whoosh.wav", 0.22);
  }
  { // S3 formula
    const s = T("s3"), h = at("s3");
    h(2, "stamp.wav", 0.2);
    ["distance", "Square", "those", "root."].forEach((w, k) => h(s.cueS(0, w) - 4, `step${(k % 3) + 1}.wav`, 0.2));
  }
  { // S4 batter A
    const s = T("s4"), h = at("s4");
    h(2, "stamp.wav", 0.2);
    for (const b of [s.cueS(0, "Scores:"), s.sent(1).from + 10, s.sent(2).from + 10]) for (let k = 0; k < 5; k++) h(b + k * 6, "tick.wav", 0.12);
    h(s.cueS(2, "10.") - 4, "pop.wav", 0.22);
    h(s.cueS(3, "2.") - 4, "pop.wav", 0.2);
    h(s.cueS(3, "1.4.") - 4, "sparkle.wav", 0.24);
  }
  { // S5 batter B
    const s = T("s5"), h = at("s5");
    h(2, "stamp.wav", 0.2);
    for (const b of [s.cueS(0, "Distances:"), s.sent(1).from]) for (let k = 0; k < 5; k++) h(b + k * 6, "tick.wav", 0.12);
    h(s.cueS(1, "9,050.") - 4, "pop.wav", 0.22);
    h(s.cueS(1, "42.5.") - 4, "glitch.wav", 0.24);
  }
  { // S6 verdict
    const s = T("s6"), h = at("s6");
    h(2, "stamp.wav", 0.2);
    h(s.cueS(0, "A") - 4, "pop.wav", 0.2);
    h(s.cueS(0, "B") - 4, "whoosh.wav", 0.2);
    h(s.sent(1).from - 4, "sparkle.wav", 0.24);
  }
  { // S7 everyday
    const s = T("s7"), h = at("s7");
    h(2, "stamp.wav", 0.2);
    for (let i = 1; i <= 3; i++) h(s.sent(i).from - 4, `step${i}.wav`, 0.2);
  }
  { // S8 rule
    const s = T("s8"), h = at("s8");
    h(2, "stamp.wav", 0.2);
    h(s.cueS(1, "68%") - 4, "pop.wav", 0.22);
    h(s.cueS(1, "95%") - 4, "pop.wav", 0.22);
    h(s.sent(2).from - 4, "sparkle.wav", 0.2);
  }
  { // S9 ML
    const s = T("s9"), h = at("s9");
    h(2, "stamp.wav", 0.2);
    h(s.cueS(0, "standardization:") - 4, "pop.wav", 0.22);
    h(s.cueS(1, "three") - 4, "glitch.wav", 0.22);
  }
  { // S10 summary
    const s = T("s10"), h = at("s10");
    h(2, "stamp.wav", 0.2);
    h(s.cueS(0, "average") - 4, "pop.wav", 0.2);
    h(s.cueS(0, "Standard") - 4, "pop.wav", 0.2);
    h(s.cueS(1, "Save") - 4, "sparkle.wav", 0.22);
  }
  { // S11 end card
    const s = T("s11"), h = at("s11");
    const FOLW = s.cueS(0, "follow"), SIMPLE = s.cueS(0, "simple!");
    h(s.sent(0).from - 4, "scribble-short.wav", 0.16);
    h(FOLW - 4, "pop.wav", 0.3);
    h(FOLW + 10, "click.wav", 0.3);
    h(FOLW + 14, "button.wav", 0.45);
    h(SIMPLE - 4, "marker.wav", 0.25);
    h(SIMPLE + 4, "sparkle.wav", 0.22);
  }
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
