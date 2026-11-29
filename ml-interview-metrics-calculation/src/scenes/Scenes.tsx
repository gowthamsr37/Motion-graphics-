// ML Interview (unnumbered) — How to calculate accuracy, precision, recall and F1 from a confusion matrix.
// Example: a spam filter on 200 emails: TP 30 · FN 10 · FP 20 · TN 140 → accuracy 85%, precision 60%, recall 75%, F1 0.67.
// S1 hook (same as the metrics reel) · S2 the example (boxes fill + count up) · S3 totals · S4 accuracy · S5 precision ·
// S6 recall · S7 F1 · S8 the full answer (save) · S9 quiz + end card.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bookmark } from "../components/Guide";
import { Cta } from "../components/Cta";
import { PollHint } from "../components/Quiz";
import { Panel, Pill, Pop, Txt } from "../components/D2";
import { ease } from "../components/Motion";
import { alpha, glowText, theme } from "../theme";
import { useScene } from "../timing";

const C = theme.colors;
type Cell = "tp" | "fn" | "fp" | "tn";
const CELLS: Record<Cell, { n: number; t: string; c: string }> = {
  tp: { n: 30, t: "TRUE POSITIVE", c: C.green },
  fn: { n: 10, t: "FALSE NEGATIVE", c: C.red },
  fp: { n: 20, t: "FALSE POSITIVE", c: C.orange },
  tn: { n: 140, t: "TRUE NEGATIVE", c: C.cyan },
};

// the animated confusion matrix: labels, optional big abbreviations (hook), assemble/snap, per-cell appear + count-up,
// highlight (others dim) with a gentle pulse
const Matrix: React.FC<{ w?: number; ch?: number; abbr?: boolean; assemble?: number; snap?: number; show?: Partial<Record<Cell, number>>; countAt?: Partial<Record<Cell, number>>; hi?: Cell[]; pos?: string; neg?: string }> = ({ w = 960, ch = 190, abbr, assemble, snap, show, countAt, hi, pos = "SPAM", neg = "NORMAL" }) => {
  const frame = useCurrentFrame();
  const cw = (w - 170) / 2;
  const cell = (k: Cell) => {
    const c = CELLS[k];
    const o = show && show[k] !== undefined ? ease(frame, [show[k]! - 4, show[k]! + 4], [0, 1]) : 1;
    const n = countAt && countAt[k] !== undefined ? Math.round(c.n * ease(frame, [countAt[k]!, countAt[k]! + 20], [0, 1])) : c.n;
    const dim = hi && !hi.includes(k);
    const OFF: Record<Cell, [number, number, number]> = { tp: [-320, -260, -28], fn: [320, -260, 28], fp: [-320, 260, 22], tn: [320, 260, -22] };
    const PH: Record<Cell, number> = { tp: 0, fn: 1.7, fp: 3.1, tn: 4.4 };
    const a = assemble !== undefined ? ease(frame, [assemble, assemble + 16], [0, 1]) : 1;
    const wob = assemble !== undefined && snap !== undefined && frame < snap ? 1 : 0;
    const flash = snap !== undefined ? Math.max(0, 1 - Math.abs(frame - snap - 4) / 10) : 0;
    const pul = hi && hi.includes(k) ? 1 + 0.03 * Math.sin(frame * 0.25) : 1;
    const tx = OFF[k][0] * (1 - a) + (wob ? Math.sin(frame * 0.35 + PH[k]) * 8 : 0);
    const ty = OFF[k][1] * (1 - a) + (wob ? Math.cos(frame * 0.3 + PH[k]) * 6 : 0);
    const rot = OFF[k][2] * (1 - a) + (wob ? Math.sin(frame * 0.27 + PH[k]) * 5 : 0);
    return (
      <div key={k} style={{ width: cw, height: ch, boxSizing: "border-box", borderRadius: 20, background: alpha(c.c, dim ? 0.05 : 0.2), border: `4px solid ${dim ? alpha(c.c, 0.25) : c.c}`, boxShadow: flash > 0 ? `0 0 ${60 * flash}px ${c.c}` : hi && !dim ? `0 0 26px ${alpha(c.c, 0.6)}` : undefined, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, opacity: o * a * (dim ? 0.4 : 1), transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${(0.85 + 0.15 * o) * pul * (1 + 0.08 * flash) * (0.6 + 0.4 * a)})` }}>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: abbr ? 130 : 84, color: c.c, lineHeight: 1, textShadow: glowText(c.c, 0.5) }}>{abbr ? k.toUpperCase() : n}</div>
        <div style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, letterSpacing: "0.08em", color: C.text }}>{abbr ? c.t : `${k.toUpperCase()} · ${c.t}`}</div>
      </div>
    );
  };
  const lab: React.CSSProperties = { fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, letterSpacing: "0.1em", color: C.dim, textAlign: "center" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", gap: 10, marginLeft: 160 }}>
        <div style={{ ...lab, width: cw }}>PREDICTED {pos}</div>
        <div style={{ ...lab, width: cw }}>PREDICTED {neg}</div>
      </div>
      {[0, 1].map((r) => (
        <div key={r} style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ ...lab, width: 150, textAlign: "right" }}>ACTUAL {r === 0 ? pos : neg}</div>
          {r === 0 ? [cell("tp"), cell("fn")] : [cell("fp"), cell("tn")]}
        </div>
      ))}
    </div>
  );
};

const Term: React.FC<{ t: string; c: string; n: number }> = ({ t, c, n }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 26px", borderRadius: 999, background: alpha(c, 0.16), border: `3px solid ${c}`, whiteSpace: "nowrap" }}>
    <span style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, letterSpacing: "0.16em", color: C.dim }}>FORMULA {n}</span>
    <span style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 40, color: C.text }}>{t}</span>
  </div>
);

// the step-by-step formula panel: each line appears on its cue; the last line is the big result
const Steps: React.FC<{ c: string; lines: { t: React.ReactNode; at: number }[]; h?: number }> = ({ c, lines, h = 330 }) => {
  const frame = useCurrentFrame();
  return (
    <Panel w={980} h={h} color={c} style={{ gap: 10, alignItems: "flex-start", padding: "0 40px" }}>
      {lines.map((l, i) => {
        const p = ease(frame, [l.at - 4, l.at + 6], [0, 1]);
        const last = i === lines.length - 1;
        return (
          <div key={i} style={{ opacity: p, transform: `translateX(${(1 - p) * -30}px)`, fontFamily: theme.fonts.mono, fontWeight: 700, fontSize: last ? 64 : 40, color: last ? c : C.text, textShadow: last ? glowText(c, 0.5) : undefined, whiteSpace: "nowrap" }}>{l.t}</div>
        );
      })}
    </Panel>
  );
};

// SCENE 1 — HOOK (frame 0): the challenge. The real-number matrix (30 · 10 / 20 · 140) spins in; a 10-second countdown
// ring ticks; "Calculate PRECISION in 10 seconds?"; MOST PEOPLE CAN'T stamp; all 4 formulas by the end; save.
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const CANT = s.cueS(1, "can't.");
  const left = Math.max(0, 10 - frame / 30);
  const stamp = ease(frame, [CANT - 3, CANT + 4], [0, 1]);
  const R = 70, CIRC = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <Pop x={540} y={400} at={0}>
        <div style={{ textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, lineHeight: 1.04, whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 56, color: C.text }}>Calculate</div>
          <div style={{ fontSize: 96, color: C.orange, textShadow: glowText(C.orange, 0.6) }}>PRECISION</div>
          <div style={{ fontSize: 56, color: C.text }}>in <span style={{ color: C.yellow }}>10 seconds</span>?</div>
        </div>
      </Pop>
      <Pop x={540} y={810} at={0}>
        <Matrix w={980} ch={230} assemble={0} snap={CANT} />
      </Pop>
      <div style={{ position: "absolute", left: 540, top: 1140, transform: "translate(-50%, -50%)", opacity: 1 - stamp * 0.6 }}>
        <svg width={180} height={180} viewBox="0 0 180 180">
          <circle cx={90} cy={90} r={R} fill="rgba(10,14,40,0.85)" stroke={alpha(C.text, 0.15)} strokeWidth={12} />
          <circle cx={90} cy={90} r={R} fill="none" stroke={left < 4 ? C.red : C.yellow} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${(left / 10) * CIRC} ${CIRC}`} transform="rotate(-90 90 90)" style={{ filter: `drop-shadow(0 0 10px ${left < 4 ? C.red : C.yellow})` }} />
          <text x={90} y={92} textAnchor="middle" dominantBaseline="central" fontFamily={theme.fonts.display} fontWeight={800} fontSize={70} fill={C.text}>{Math.ceil(left)}</text>
        </svg>
      </div>
      {frame >= CANT - 3 ? (
        <div style={{ position: "absolute", left: 540, top: 820, transform: `translate(-50%, -50%) rotate(-8deg) scale(${2 - stamp})`, opacity: stamp, padding: "12px 36px", border: `8px solid ${C.red}`, borderRadius: 20, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 80, color: C.red, background: "rgba(10,14,40,0.9)", textShadow: glowText(C.red, 0.5), whiteSpace: "nowrap" }}>MOST PEOPLE CAN'T</div>
      ) : null}
      <Pop x={540} y={1250} at={s.cueS(1, "end") - 4}>
        <Txt size={42}>by the end: <span style={{ color: C.green }}>all 4 formulas, in seconds</span></Txt>
      </Pop>
      <Pop x={540} y={1340} at={s.cueS(2, "save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          ASKED IN EVERY ML INTERVIEW · SAVE IT
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — THE EXAMPLE: spam = positive; each box fills and counts up on its sentence
export const S2: React.FC = () => {
  const s = useScene("s2");
  const at = { tp: s.sent(1).from, fn: s.sent(2).from, fp: s.sent(3).from, tn: s.sent(4).from };
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Txt size={50}>a spam filter · <span style={{ color: C.yellow }}>200 emails</span></Txt>
      </Pop>
      <Pop x={540} y={320} at={s.cueS(0, "positive.") - 4}>
        <Pill color={C.red} size={30}>SPAM = POSITIVE (what we're hunting)</Pill>
      </Pop>
      <Pop x={540} y={640} at={s.sent(1).from - 8}>
        <Matrix show={at} countAt={at} />
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — TOTALS: actual spam = 40 (row), predicted spam = 50 (column), total = 200
export const S3: React.FC = () => {
  const s = useScene("s3");
  const R = [{ t: <>actual spam = 30 + 10 = <span style={{ color: C.green }}>40</span></>, w: "40." }, { t: <>predicted spam = 30 + 20 = <span style={{ color: C.orange }}>50</span></>, w: "50." }, { t: <>total = <span style={{ color: C.yellow }}>200</span></>, w: "200." }];
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Txt size={52}>first: <span style={{ color: C.yellow }}>add them up</span></Txt>
      </Pop>
      <Pop x={540} y={560} at={0}>
        <Matrix />
      </Pop>
      {R.map((r, i) => (
        <Pop key={i} x={540} y={920 + i * 100} at={s.cueS(1, r.w) - 6}>
          <Txt size={44} font="mono">{r.t}</Txt>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

// a formula scene: FORMULA n tag · the question · the matrix with the used boxes lit · the step-by-step panel · a takeaway
const FormulaScene: React.FC<{ id: string; n: number; name: string; c: string; q: React.ReactNode; hi: Cell[]; hiW: { seg: number; w: string }; lines: { t: React.ReactNode; seg: number; w: string }[]; note?: { t: React.ReactNode; seg: number; w: string } }> = ({ id, n, name, c, q, hi, hiW, lines, note }) => {
  const frame = useCurrentFrame();
  const s = useScene(id as never);
  const HI = s.cueS(hiW.seg, hiW.w);
  return (
    <AbsoluteFill>
      <Pop x={540} y={220} at={0}>
        <Term t={name} c={c} n={n} />
      </Pop>
      <Pop x={540} y={320} at={s.sent(1).from - 4}>
        <Txt size={36} font="body" style={{ textAlign: "center" }}>{q}</Txt>
      </Pop>
      <Pop x={540} y={600} at={s.sent(1).from}>
        <Matrix ch={170} hi={frame >= HI - 4 ? hi : undefined} />
      </Pop>
      <Pop x={540} y={985} at={s.cueS(lines[0].seg, lines[0].w) - 6}>
        <Steps c={c} h={290} lines={lines.map((l) => ({ t: l.t, at: s.cueS(l.seg, l.w) }))} />
      </Pop>
      {note ? (
        <Pop x={540} y={1195} at={s.cueS(note.seg, note.w) - 4}>
          <Pill color={c} size={32}>{note.t}</Pill>
        </Pop>
      ) : null}
    </AbsoluteFill>
  );
};
export const S4: React.FC = () => (
  <FormulaScene id="s4" n={1} name="ACCURACY" c={C.cyan} q={<>out of <span style={{ color: C.cyan }}>all</span> predictions, how many were right?</>} hi={["tp", "tn"]} hiW={{ seg: 1, w: "diagonal:" }}
    lines={[{ t: "Accuracy = (TP + TN) / total", seg: 1, w: "diagonal:" }, { t: "= (30 + 140) / 200", seg: 2, w: "170." }, { t: "= 170 / 200", seg: 2, w: "200." }, { t: "= 85%", seg: 2, w: "85%." }]}
    note={{ t: "the right ones = the diagonal", seg: 1, w: "diagonal:" }} />
);
export const S5: React.FC = () => (
  <FormulaScene id="s5" n={2} name="PRECISION" c={C.orange} q={<>when the filter <span style={{ color: C.orange }}>says spam</span>, how often is it right?</>} hi={["tp", "fp"]} hiW={{ seg: 1, w: "column." }}
    lines={[{ t: "Precision = TP / (TP + FP)", seg: 1, w: "column." }, { t: "= 30 / (30 + 20)", seg: 2, w: "wrong." }, { t: "= 30 / 50", seg: 2, w: "50." }, { t: "= 60%", seg: 2, w: "60%." }]}
    note={{ t: "4 in 10 emails in your spam folder are normal", seg: 2, w: "4" }} />
);
export const S6: React.FC = () => (
  <FormulaScene id="s6" n={3} name="RECALL" c={C.green} q={<>of all the <span style={{ color: C.green }}>real spam</span>, how much did we catch?</>} hi={["tp", "fn"]} hiW={{ seg: 1, w: "row." }}
    lines={[{ t: "Recall = TP / (TP + FN)", seg: 1, w: "row." }, { t: "= 30 / (30 + 10)", seg: 2, w: "missed." }, { t: "= 30 / 40", seg: 2, w: "40." }, { t: "= 75%", seg: 2, w: "75%." }]}
    note={{ t: "1 in 4 spam emails still reaches your inbox", seg: 2, w: "1" }} />
);

// SCENE 7 — F1: the formula, the numbers, the result; only high when both are high
export const S7: React.FC = () => {
  const s = useScene("s7");
  return (
    <AbsoluteFill>
      <Pop x={540} y={220} at={0}>
        <Term t="F1 SCORE" c={C.violet} n={4} />
      </Pop>
      <Pop x={540} y={330} at={s.cueS(0, "combines") - 4}>
        <Txt size={38} font="body">combines <span style={{ color: C.orange }}>precision 60%</span> + <span style={{ color: C.green }}>recall 75%</span></Txt>
      </Pop>
      <Pop x={540} y={700} at={s.sent(1).from - 6}>
        <Steps c={C.violet} h={560} lines={[
          { t: "F1 = 2 × P × R / (P + R)", at: s.sent(1).from },
          { t: "= 2 × 0.6 × 0.75 / (0.6 + 0.75)", at: s.cueS(2, "0.9.") - 30 },
          { t: "= 0.9 / 1.35", at: s.cueS(2, "1.35.") },
          { t: "= 0.67 → 67%", at: s.cueS(2, "67%.") },
        ]} />
      </Pop>
      <Pop x={540} y={1110} at={s.sent(3).from - 4}>
        <Pill color={C.violet} size={34} solid>HIGH ONLY WHEN BOTH ARE HIGH</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — THE FULL ANSWER (save): the matrix + 4 result tiles popping on their words
export const S8: React.FC = () => {
  const s = useScene("s8");
  const T = [
    { m: "Accuracy", v: "85%", f: "(TP+TN)/total", c: C.cyan, w: "85%." },
    { m: "Precision", v: "60%", f: "TP/(TP+FP)", c: C.orange, w: "60." },
    { m: "Recall", v: "75%", f: "TP/(TP+FN)", c: C.green, w: "75." },
    { m: "F1", v: "0.67", f: "2PR/(P+R)", c: C.violet, w: "67." },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Txt size={52} color={C.yellow} glow>ONE MATRIX → 4 ANSWERS</Txt>
      </Pop>
      <Pop x={540} y={520} at={4}>
        <Matrix ch={150} w={900} />
      </Pop>
      <div style={{ position: "absolute", left: 50, right: 50, top: 740, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {T.map((t) => (
          <Pop key={t.m} x={0} y={0} at={s.cueS(1, t.w) - 4} anchor="left" style={{ position: "relative", transform: "none" }}>
            <Panel w={480} h={190} color={t.c} style={{ gap: 2 }}>
              <Txt size={32}>{t.m}</Txt>
              <Txt size={64} color={t.c} glow>{t.v}</Txt>
              <Txt size={24} font="mono" color={C.dim}>{t.f}</Txt>
            </Panel>
          </Pop>
        ))}
      </div>
      <Pop x={540} y={1200} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          DRAW THE MATRIX FIRST · SAVE THIS
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — QUIZ (TP 8 · FP 2 → precision 8/10 = 80%, answer A) + END CARD
const OPTS = [{ l: "80%", c: C.cyan }, { l: "90%", c: C.orange }, { l: "96%", c: C.green }, { l: "50%", c: C.violet }];
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "precision?");
  const VOTE = s.cueS(0, "Vote");
  const FOL = s.sent(1).from;
  const clear = ease(frame, [FOL - 10, FOL], [0, 1]);
  const Q = [["TP", "8", C.green], ["FN", "2", C.red], ["FP", "2", C.orange], ["TN", "88", C.cyan]] as const;
  return (
    <AbsoluteFill>
      {clear < 1 ? (
        <AbsoluteFill style={{ opacity: 1 - clear, transform: `translateY(${-30 * clear}px)` }}>
          <Pop x={540} y={240} at={P0 - 6}>
            <Pill color={C.yellow} size={46}>YOUR TURN!</Pill>
          </Pop>
          <div style={{ position: "absolute", left: 190, right: 190, top: 330, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {Q.map(([k, v, c], i) => (
              <div key={k} style={{ opacity: ease(frame, [P0 + i * 10, P0 + i * 10 + 6], [0, 1]), height: 130, borderRadius: 18, background: alpha(c, 0.2), border: `4px solid ${c}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
                <span style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 40, color: C.text }}>{k}</span>
                <span style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 64, color: c }}>{v}</span>
              </div>
            ))}
          </div>
          <Pop x={540} y={690} at={Wd - 8}>
            <Txt size={60} color={C.yellow} glow>precision = ?</Txt>
          </Pop>
          {OPTS.map((o, i) => (
            <Pop key={o.l} x={540} y={810 + i * 105} at={Wd + 4 + i * 4}>
              <div style={{ width: 600, height: 90, boxSizing: "border-box", borderRadius: 20, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(o.c, 0.8)}` }}>
                <div style={{ width: 56, height: 56, borderRadius: 28, background: o.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 32, color: C.ink }}>{"ABCD"[i]}</div>
                <Txt size={46}>{o.l}</Txt>
              </div>
            </Pop>
          ))}
          <div style={{ transform: "scale(1.35)", transformOrigin: "540px 1270px", position: "absolute", inset: 0 }}>
            <PollHint at={VOTE - 2} out={FOL - 4} y={1270} />
          </div>
        </AbsoluteFill>
      ) : null}
      {frame >= FOL - 6 ? (
        <Cta FOL={FOL} FOLW={s.cueS(1, "follow")} DATAW={s.cueS(1, "more")} SIMPLE={s.cueS(1, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
          chips={[{ l: "Accuracy", c: C.cyan }, { l: "Precision", c: C.orange }, { l: "Recall", c: C.green }, { l: "F1", c: C.violet }]} />
      ) : null}
    </AbsoluteFill>
  );
};
