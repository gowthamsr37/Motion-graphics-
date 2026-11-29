// ML Interview Question (unnumbered) — Which classification metric would you use?
// Running example: a fraud model on 1,000 transactions, 10 fraud. Better model: TP 8 · FP 12 · FN 2 · TN 978.
// S1 hook + cheat-sheet flash · S2 accuracy trap · S3 confusion matrix · S4 precision (spam) · S5 recall (cancer) ·
// S6 threshold trade-off · S7 F1 · S8 ROC-AUC · S9 the interview answer (save) · S10 quiz + end card.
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
export const MET = [
  { m: "Accuracy", w: "balanced classes", c: C.cyan },
  { m: "Precision", w: "false alarms costly (spam)", c: C.orange },
  { m: "Recall", w: "misses costly (cancer, fraud)", c: C.green },
  { m: "F1 score", w: "need both", c: C.violet },
  { m: "ROC-AUC", w: "compare models", c: C.yellow },
];

const Stamp: React.FC<{ at: number; text: string; y: number; c?: string; size?: number }> = ({ at, text, y, c = C.red, size = 90 }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at - 3, at + 4], [0, 1]);
  if (frame < at - 3) return null;
  return <div style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%, -50%) rotate(-7deg) scale(${2 - p})`, opacity: p, padding: "10px 36px", border: `8px solid ${c}`, borderRadius: 18, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: size, color: c, background: "rgba(10,14,40,0.88)", textShadow: glowText(c, 0.5), whiteSpace: "nowrap", zIndex: 5 }}>{text}</div>;
};

const Term: React.FC<{ t: string; c: string }> = ({ t, c }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 26px", borderRadius: 999, background: alpha(c, 0.16), border: `3px solid ${c}`, whiteSpace: "nowrap" }}>
    <span style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, letterSpacing: "0.16em", color: C.dim }}>METRIC</span>
    <span style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 40, color: C.text }}>{t}</span>
  </div>
);

// ---------- the confusion matrix (TP 8 · FN 2 / FP 12 · TN 978) ----------
type Cell = "tp" | "fn" | "fp" | "tn";
const CELLS: Record<Cell, { n: number; t: string; d: string; c: string }> = {
  tp: { n: 8, t: "TRUE POSITIVE", d: "said fraud · was fraud ✓", c: C.green },
  fn: { n: 2, t: "FALSE NEGATIVE", d: "said normal · was fraud ✗", c: C.red },
  fp: { n: 12, t: "FALSE POSITIVE", d: "said fraud · was normal ✗", c: C.orange },
  tn: { n: 978, t: "TRUE NEGATIVE", d: "said normal · was normal ✓", c: C.cyan },
};
export const Matrix: React.FC<{ show?: Partial<Record<Cell, number>>; hi?: Cell[]; w?: number; small?: boolean; vals?: Partial<Record<Cell, number>>; alarm?: Cell; hideN?: boolean; blank?: boolean; abbr?: boolean; ch0?: number; assemble?: number; snap?: number; countFrom?: number; pulse?: boolean }> = ({ show, hi, w = 960, small, vals, alarm, hideN, blank, abbr, ch0, assemble, snap, countFrom, pulse }) => {
  const frame = useCurrentFrame();
  const cw = (w - 170) / 2;
  const ch = ch0 ?? (small ? 150 : 210);
  const cell = (k: Cell) => {
    const c = CELLS[k];
    const o = show && show[k] !== undefined ? ease(frame, [show[k]! - 4, show[k]! + 4], [0, 1]) : 1;
    const dim = hi && !hi.includes(k);
    const n0 = vals && vals[k] !== undefined ? vals[k]! : c.n;
    const n = countFrom !== undefined ? Math.round(n0 * ease(frame, [countFrom, countFrom + 24], [0, 1])) : n0;
    const al = alarm === k;
    const OFF: Record<Cell, [number, number, number]> = { tp: [-320, -260, -28], fn: [320, -260, 28], fp: [-320, 260, 22], tn: [320, 260, -22] };
    const PH: Record<Cell, number> = { tp: 0, fn: 1.7, fp: 3.1, tn: 4.4 };
    const a = assemble !== undefined ? ease(frame, [assemble, assemble + 16], [0, 1]) : 1;
    const wob = assemble !== undefined && snap !== undefined && frame < snap ? 1 : 0;
    const sn = snap !== undefined ? ease(frame, [snap, snap + 10], [0, 1]) : 0;
    const tx = OFF[k][0] * (1 - a) + (wob ? Math.sin(frame * 0.35 + PH[k]) * 8 : 0) + (al ? Math.sin(frame * 1.6) * 7 : 0);
    const ty = OFF[k][1] * (1 - a) + (wob ? Math.cos(frame * 0.3 + PH[k]) * 6 : 0);
    const rot = OFF[k][2] * (1 - a) + (wob ? Math.sin(frame * 0.27 + PH[k]) * 5 : 0);
    const pul = pulse && hi && hi.includes(k) ? 1 + 0.035 * Math.sin(frame * 0.25) : 1;
    const flash = snap !== undefined ? Math.max(0, 1 - Math.abs(frame - snap - 4) / 10) : 0;
    return (
      <div key={k} style={{ width: cw, height: ch, boxSizing: "border-box", borderRadius: 18, background: alpha(c.c, dim ? 0.05 : 0.2), border: `4px solid ${dim ? alpha(c.c, 0.25) : c.c}`, boxShadow: al ? `0 0 ${34 + 14 * Math.sin(frame * 0.5)}px ${C.red}` : flash > 0 ? `0 0 ${60 * flash}px ${c.c}` : hi && !dim ? `0 0 24px ${alpha(c.c, 0.6)}` : undefined, outline: al ? `5px solid ${C.red}` : undefined, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, opacity: o * a * (dim ? 0.45 : 1), transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${(0.85 + 0.15 * o) * pul * (1 + 0.08 * flash) * (0.6 + 0.4 * a) + 0 * sn})` }}>
        {abbr ? <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 130, color: c.c, lineHeight: 1, textShadow: glowText(c.c, 0.5) }}>{k.toUpperCase()}</div> : blank ? <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 90, color: alpha(c.c, 0.8), lineHeight: 1 }}>?</div> : hideN ? null : <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: small ? 54 : 70, color: al ? C.red : c.c, lineHeight: 1 }}>{n}</div>}
        {blank ? null : <div style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: abbr ? 26 : hideN ? 30 : small ? 20 : 24, letterSpacing: "0.08em", color: C.text }}>{c.t}</div>}
        {small || blank || abbr ? null : <div style={{ fontFamily: theme.fonts.body, fontWeight: 700, fontSize: hideN ? 26 : 24, color: hideN ? c.c : C.dim }}>{c.d}</div>}
      </div>
    );
  };
  const lab: React.CSSProperties = { fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, letterSpacing: "0.1em", color: C.dim, textAlign: "center" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", gap: 10, marginLeft: 160 }}>
        <div style={{ ...lab, width: cw }}>PREDICTED FRAUD</div>
        <div style={{ ...lab, width: cw }}>PREDICTED NORMAL</div>
      </div>
      {(["tp-fn", "fp-tn"] as const).map((row, r) => (
        <div key={row} style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ ...lab, width: 150, textAlign: "right" }}>{r === 0 ? "ACTUAL FRAUD" : "ACTUAL NORMAL"}</div>
          {r === 0 ? [cell("tp"), cell("fn")] : [cell("fp"), cell("tn")]}
        </div>
      ))}
    </div>
  );
};

// SCENE 5 — THE TRAP: "99% accurate" over the lazy model's confusion matrix
// (TP 0 · FN 10 / FP 0 · TN 990); good model? → WRONG → the TP box flashes red "0 fraud caught"; then the cheat sheet.
export const STrap: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const SHEET = 999999;
  const ZERO = s.cueS(1, "0");
  const top = 1 - ease(frame, [SHEET - 8, SHEET], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={215} at={0}>
        <Pill color={C.red} size={30} solid>THE INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={360} at={s.cueS(0, "fraud") - 4}>
          <div style={{ textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, lineHeight: 1.05, whiteSpace: "nowrap" }}>
            <div style={{ fontSize: 42, color: C.dim }}>your fraud model is</div>
            <div style={{ fontSize: 104, color: C.green, textShadow: glowText(C.green, 0.6) }}>99% accurate</div>
          </div>
        </Pop>
        <Pop x={540} y={720} at={s.sent(1).from - 4}>
          <Matrix small w={900} vals={{ tp: 0, fn: 10, fp: 0, tn: 990 }} countFrom={s.sent(1).from} alarm={frame >= ZERO - 4 ? "tp" : undefined} />
        </Pop>
        <Pop x={540} y={980} at={s.cueS(0, "Good") - 4} out={s.sent(1).from - 4}>
          <Txt size={68}>good model<span style={{ color: C.yellow }}>?</span></Txt>
        </Pop>
        <Stamp at={s.cueS(1, "never")} text="USELESS" y={990} size={84} />
        <Pop x={540} y={1130} at={s.cueS(1, "fool") - 6}>
          <Pill color={C.red} size={36} solid>ACCURACY ALONE CAN FOOL YOU</Pill>
        </Pop>
      </div>
      {frame >= SHEET - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={330} at={SHEET}>
            <Txt size={56} color={C.yellow} glow>THE CHEAT SHEET</Txt>
          </Pop>
          <Pop x={540} y={700} at={SHEET + 4}>
            <Panel w={1000} h={600} color={C.yellow} style={{ gap: 6 }}>
              {MET.map((r, i) => (
                <div key={r.m} style={{ width: 900, display: "flex", alignItems: "center", gap: 20, padding: "16px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: ease(frame, [SHEET + 6 + i * 5, SHEET + 12 + i * 5], [0, 1]) }}>
                  <div style={{ width: 290, padding: "8px 0", textAlign: "center", borderRadius: 14, background: alpha(r.c, 0.2), border: `3px solid ${r.c}`, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 38, color: C.text }}>{r.m}</div>
                  <Txt size={36} font="body">{r.w}</Txt>
                </div>
              ))}
            </Panel>
          </Pop>
          <Pop x={540} y={1100} at={s.cueS(2, "Save") - 4}>
            <Pill color={C.green} size={34}>
              <Bookmark size={34} color={C.green} />
              SAVE THIS · details below ↓
            </Pill>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 1 — HOOK (frame 0): "Is the CONFUSION MATRIX confusing you?" over a big matrix filled with TP · FN / FP · TN;
// NOT ANY MORE stamp; every box + every metric in 1 minute; save.
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const NOT = s.cueS(1, "Not");
  const stamp = ease(frame, [NOT - 3, NOT + 4], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={215} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <Pop x={540} y={360} at={0}>
        <div style={{ textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, lineHeight: 1.04, whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 56, color: C.text }}>Is the</div>
          <div style={{ fontSize: 84, color: C.yellow, textShadow: glowText(C.yellow, 0.6) }}>CONFUSION MATRIX</div>
          <div style={{ fontSize: 56, color: C.text, transform: frame < NOT ? `translate(${Math.sin(frame * 1.9) * 4}px, ${Math.cos(frame * 2.3) * 2}px)` : undefined, textShadow: frame < NOT && frame % 9 < 2 ? `-4px 0 ${C.red}, 4px 0 ${C.cyan}` : undefined }}>confusing you<span style={{ color: C.yellow }}>?</span></div>
        </div>
      </Pop>
      <Pop x={540} y={800} at={0}>
        <Matrix abbr w={1000} ch0={250} assemble={0} snap={NOT} />
      </Pop>
      {frame >= NOT - 3 ? (
        <div style={{ position: "absolute", left: 590, top: 800, transform: `translate(-50%, -50%) rotate(-8deg) scale(${2 - stamp})`, opacity: stamp, padding: "12px 40px", border: `8px solid ${C.green}`, borderRadius: 20, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 90, color: C.green, background: "rgba(10,14,40,0.9)", textShadow: glowText(C.green, 0.5), whiteSpace: "nowrap" }}>NOT ANY MORE ✓</div>
      ) : null}
      {frame >= NOT ? (
        <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={1920}>
          {Array.from({ length: 28 }, (_, i) => {
            const ang = (i / 28) * Math.PI * 2 + (i % 3) * 0.2;
            const t = (frame - NOT) / 22;
            if (t > 1) return null;
            const r = 80 + t * (300 + (i % 4) * 60);
            return <circle key={i} cx={590 + Math.cos(ang) * r} cy={800 + Math.sin(ang) * r * 0.8} r={9 * (1 - t) + 2} fill={[C.green, C.yellow, C.cyan, C.orange][i % 4]} opacity={1 - t} />;
          })}
        </svg>
      ) : null}
      <Pop x={540} y={1095} at={s.cueS(1, "minute,") - 4}>
        <Txt size={44}>1 minute → <span style={{ color: C.green }}>every box + every metric</span></Txt>
      </Pop>
      <Pop x={540} y={1190} at={s.cueS(2, "save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          ASKED IN EVERY ML INTERVIEW · SAVE IT
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — BASICS: POSITIVE = the thing we're hunting (fraud), NEGATIVE = normal; positive ≠ good
export const S2b: React.FC = () => {
  const s = useScene("s2");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Txt size={52}>a model to <span style={{ color: C.red }}>catch fraud</span></Txt>
      </Pop>
      <Pop x={540} y={520} at={s.cueS(0, "positive.") - 6}>
        <Panel w={940} h={240} color={C.red} style={{ flexDirection: "row", gap: 34 }}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 110, color: C.red, lineHeight: 1 }}>+</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Txt size={58}>FRAUD = <span style={{ color: C.red }}>POSITIVE</span></Txt>
            <Txt size={32} font="body" color={C.dim}>the thing we're looking for</Txt>
          </div>
        </Panel>
      </Pop>
      <Pop x={540} y={800} at={s.cueS(0, "negative.") - 6}>
        <Panel w={940} h={240} color={C.cyan} style={{ flexDirection: "row", gap: 34 }}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 110, color: C.cyan, lineHeight: 1 }}>−</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Txt size={58}>NORMAL = <span style={{ color: C.cyan }}>NEGATIVE</span></Txt>
            <Txt size={32} font="body" color={C.dim}>everything else</Txt>
          </div>
        </Panel>
      </Pop>
      <Pop x={540} y={1060} at={s.sent(1).from - 4}>
        <Pill color={C.yellow} size={36} solid>POSITIVE ≠ GOOD · it's what we're hunting</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — BASICS: TRUE = the model was right, FALSE = wrong; every prediction = 2 words
export const S3b: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const TWO = s.sent(1).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Txt size={52}>now: <span style={{ color: C.green }}>true</span> or <span style={{ color: C.red }}>false</span></Txt>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", gap: 30 }}>
        {[{ t: "TRUE", d: "the model was RIGHT", c: C.green, i: "✓", w: "right." }, { t: "FALSE", d: "the model was WRONG", c: C.red, i: "✗", w: "wrong." }].map((k) => (
          <div key={k.t} style={{ opacity: ease(frame, [s.cueS(0, k.w) - 8, s.cueS(0, k.w)], [0, 1]) }}>
            <Panel w={460} h={300} color={k.c} style={{ gap: 8 }}>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 96, color: k.c, lineHeight: 1 }}>{k.i}</div>
              <Txt size={58} color={k.c}>{k.t}</Txt>
              <Txt size={30} font="body">{k.d}</Txt>
            </Panel>
          </div>
        ))}
      </div>
      <Pop x={540} y={850} at={TWO - 4}>
        <Panel w={980} h={300} color={C.yellow} style={{ gap: 14 }}>
          <Txt size={38}>every prediction = <span style={{ color: C.yellow }}>2 words</span></Txt>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Pill color={C.green} size={40}>TRUE / FALSE</Pill>
            <Txt size={44}>+</Txt>
            <Pill color={C.red} size={40}>POSITIVE / NEGATIVE</Pill>
          </div>
          <Txt size={28} font="body" color={C.dim}>was it right? · what did it say?</Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — THE ACCURACY TRAP: 1,000 dots, 10 red (fraud); the lazy model says "not fraud" for all → 99% · caught 0
const FRAUD = new Set([37, 118, 205, 296, 412, 503, 611, 702, 846, 953]);
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const LAZY = s.cueS(1, "lazy");
  const ACC = s.cueS(1, "99%");
  const ZERO = s.cueS(1, "0");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Txt size={52}>1,000 transactions · <span style={{ color: C.red }}>10 fraud</span></Txt>
      </Pop>
      <Pop x={540} y={560} at={4}>
        <Panel w={1000} h={470} color={C.cyan}>
          <svg width={920} height={380} viewBox="0 0 920 380">
            {Array.from({ length: 1000 }, (_, i) => {
              const x = 14 + (i % 50) * 18.4, y = 14 + Math.floor(i / 50) * 18.4;
              const f = FRAUD.has(i);
              const p = ease(frame, [4 + (i % 50) * 0.3, 8 + (i % 50) * 0.3], [0, 1]);
              return <circle key={i} cx={x} cy={y} r={f ? 8 : 6} fill={f ? C.red : alpha(C.cyan, 0.75)} opacity={p} style={f ? { filter: `drop-shadow(0 0 6px ${C.red})` } : undefined} />;
            })}
          </svg>
        </Panel>
      </Pop>
      <Pop x={540} y={850} at={LAZY - 4}>
        <Pill color={C.dim} size={34}>lazy model: “not fraud” for everyone</Pill>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 930, display: "flex", justifyContent: "center", gap: 24 }}>
        <div style={{ opacity: ease(frame, [ACC - 4, ACC + 4], [0, 1]) }}>
          <Panel w={440} h={170} color={C.green}>
            <Txt size={28} font="body" color={C.dim}>accuracy</Txt>
            <Txt size={80} color={C.green} glow>99%</Txt>
          </Panel>
        </div>
        <div style={{ opacity: ease(frame, [ZERO - 4, ZERO + 4], [0, 1]) }}>
          <Panel w={440} h={170} color={C.red}>
            <Txt size={28} font="body" color={C.dim}>fraud caught</Txt>
            <Txt size={80} color={C.red} glow>0 / 10</Txt>
          </Panel>
        </div>
      </div>
      <Pop x={540} y={1180} at={s.sent(2).from - 4}>
        <Pill color={C.red} size={36} solid>ACCURACY LIES WHEN ONE CLASS IS RARE</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — THE CONFUSION MATRIX (a better model): the 4 boxes on their words
export const SBoxes: React.FC = () => {
  const s = useScene("s4");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Txt size={56}>the <span style={{ color: C.yellow }}>confusion matrix</span></Txt>
      </Pop>
      <Pop x={540} y={700} at={0}>
        <Matrix hideN show={{ tp: s.sent(0).from, tn: s.sent(1).from, fp: s.sent(2).from, fn: s.sent(3).from }} />
      </Pop>
      {(["tp", "tn", "fp", "fn"] as Cell[]).map((k, i) => <FlyCard key={k} k={k} at={s.sent(i).from} />)}
      <Pop x={540} y={1060} at={s.cueS(2, "alarm.") - 4} out={s.sent(3).from - 4}>
        <Pill color={C.orange} size={34}>FALSE ALARM: an innocent customer blocked</Pill>
      </Pop>
      <Pop x={540} y={1060} at={s.cueS(3, "dangerous") - 4}>
        <Pill color={C.red} size={34} solid>THE DANGEROUS ONE: WE MISSED IT</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// a transaction card that flies from the top into its box, then leaves a ✓ / ✗ badge in the box's corner
const CARD: Record<Cell, { said: string; was: string; ok: boolean; x: number; y: number }> = {
  tp: { said: "FRAUD", was: "FRAUD", ok: true, x: 417, y: 610 },
  fn: { said: "NORMAL", was: "FRAUD", ok: false, x: 822, y: 610 },
  fp: { said: "FRAUD", was: "NORMAL", ok: false, x: 417, y: 830 },
  tn: { said: "NORMAL", was: "NORMAL", ok: true, x: 822, y: 830 },
};
const FlyCard: React.FC<{ k: Cell; at: number }> = ({ k, at }) => {
  const frame = useCurrentFrame();
  const c = CARD[k];
  const t = ease(frame, [at, at + 18], [0, 1]);
  if (frame < at) return null;
  const land = frame >= at + 18;
  const x = 540 + (c.x - 540) * t, y = 330 + (c.y - 330) * t - Math.sin(t * Math.PI) * 120;
  const badge = ease(frame, [at + 18, at + 24], [0, 1]);
  return (
    <>
      {!land ? (
        <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${(1 - t) * (k === "fn" || k === "tn" ? 20 : -20)}deg) scale(${1.1 - 0.5 * t})`, padding: "12px 18px", borderRadius: 14, background: "#F8FAFC", boxShadow: "0 12px 30px rgba(0,0,0,0.5)", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 26, color: "#0A1A3A", whiteSpace: "nowrap", zIndex: 6 }}>
          said <span style={{ color: c.said === "FRAUD" ? "#DC2626" : "#0284C7" }}>{c.said}</span> · was <span style={{ color: c.was === "FRAUD" ? "#DC2626" : "#0284C7" }}>{c.was}</span>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: c.x + 160, top: c.y - 72, transform: `translate(-50%, -50%) scale(${badge})`, width: 64, height: 64, borderRadius: 32, background: c.ok ? C.green : C.red, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 40, color: C.ink, boxShadow: `0 0 20px ${c.ok ? C.green : C.red}`, zIndex: 6 }}>{c.ok ? "✓" : "✗"}</div>
    </>
  );
};

// a metric scene: METRIC tag · question · the matrix with the relevant cells lit · formula + value · real example card
const MetricScene: React.FC<{ id: string; name: string; c: string; q: React.ReactNode; hi: Cell[]; formula: React.ReactNode; value: string; valueW: string; ex: { icon: string; t: React.ReactNode; w: string } }> = ({ id, name, c, q, hi, formula, value, valueW, ex }) => {
  const frame = useCurrentFrame();
  const s = useScene(id as never);
  const Q = s.sent(1).from;
  const V = s.cueS(1, valueW);
  return (
    <AbsoluteFill>
      <Pop x={540} y={225} at={0}>
        <Term t={name} c={c} />
      </Pop>
      <Pop x={540} y={335} at={Q - 4}>
        <Txt size={40} font="body" style={{ textAlign: "center" }}>{q}</Txt>
      </Pop>
      <Pop x={540} y={555} at={Q + 4}>
        <Matrix small pulse hi={frame >= Q + 10 ? hi : undefined} w={900} />
      </Pop>
      <Pop x={540} y={800} at={V - 6}>
        <Panel w={960} h={150} color={c} style={{ flexDirection: "row", gap: 28 }}>
          <Txt size={38} font="mono">{formula}</Txt>
          <Txt size={72} color={c} glow>{Math.round(parseFloat(value) * ease(frame, [V - 4, V + 16], [0, 1]))}%</Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={1040} at={s.cueS(2, ex.w) - 4}>
        <Panel w={960} h={230} color={C.text} style={{ flexDirection: "row", gap: 26, padding: "0 30px" }}>
          <div style={{ fontSize: 90, lineHeight: 1, fontFamily: theme.fonts.display, fontWeight: 800, color: c, width: 120, textAlign: "center" }}>{ex.icon}</div>
          <Txt size={34} font="body" style={{ whiteSpace: "normal", width: 720, lineHeight: 1.25 }}>{ex.t}</Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};
const y = (t: string, c: string = C.yellow) => <span style={{ color: c }}>{t}</span>;
export const S4: React.FC = () => <MetricScene id="s6" name="PRECISION" c={C.orange} q={<>when the model <span style={{ color: C.orange }}>shouts fraud</span>, how often is it right?</>} hi={["tp", "fp"]} formula={<>TP / (TP + FP) = 8 / 20 =</>} value="40%" valueW="20." ex={{ icon: "✉", w: "spam", t: <>matters when {y("false alarms hurt")}: a job offer hidden in spam, or a bank blocking {y("genuine payments", C.red)}.</> }} />;
export const S5: React.FC = () => <MetricScene id="s7" name="RECALL" c={C.green} q={<>of all the <span style={{ color: C.green }}>fraud out there</span>, how much did we catch?</>} hi={["tp", "fn"]} formula={<>TP / (TP + FN) = 8 / 10 =</>} value="80%" valueW="10." ex={{ icon: "✚", w: "cancer", t: <>matters when {y("misses hurt")}: in cancer screening a {y("miss can cost a life", C.red)}; in fraud, a miss = money lost.</> }} />;

// SCENE 6 — THE TRADE-OFF: a threshold slider; lower → recall up, precision down; raise → the opposite
const Pp = (t: number) => 0.15 + 0.8 * t;
const Rr = (t: number) => 1 - 0.85 * Math.pow(t, 1.4);
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const LO = s.cueS(1, "Lower");
  const HI = s.cueS(1, "Raise");
  const t = frame < LO - 6 ? 0.5 : frame < HI - 6 ? 0.5 + (0.12 - 0.5) * ease(frame, [LO - 6, LO + 20], [0, 1]) : 0.12 + (0.88 - 0.12) * ease(frame, [HI - 6, HI + 20], [0, 1]);
  const bar = (v: number, c: string, l: string) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ width: 170, height: 380, borderRadius: 18, background: alpha(C.text, 0.07), position: "relative", overflow: "hidden", border: `3px solid ${alpha(c, 0.5)}` }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${v * 100}%`, background: c }} />
      </div>
      <Txt size={36}>{l}</Txt>
      <Txt size={48} color={c} glow>{Math.round(v * 100)}%</Txt>
    </div>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Txt size={56}>you can't max out <span style={{ color: C.yellow }}>both</span></Txt>
      </Pop>
      <Pop x={540} y={660} at={s.sent(1).from - 6}>
        <Panel w={980} h={640} color={C.violet} style={{ gap: 20 }}>
          <div style={{ display: "flex", gap: 120 }}>
            {bar(Pp(t), C.orange, "precision")}
            {bar(Rr(t), C.green, "recall")}
          </div>
          <div style={{ width: 760, position: "relative", height: 60 }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 26, height: 8, borderRadius: 4, background: alpha(C.text, 0.25) }} />
            <div style={{ position: "absolute", left: `${t * 100}%`, top: 0, width: 56, height: 56, marginLeft: -28, borderRadius: 28, background: C.yellow, boxShadow: `0 0 20px ${C.yellow}` }} />
            <div style={{ position: "absolute", left: 0, top: 64, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, color: C.dim }}>low threshold: flag more</div>
            <div style={{ position: "absolute", right: 0, top: 64, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, color: C.dim }}>high: flag less</div>
          </div>
        </Panel>
      </Pop>
      <Pop x={540} y={1110} at={s.cueS(1, "trade-off.") - 6}>
        <Pill color={C.yellow} size={38} solid>IT'S ALWAYS A TRADE-OFF</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 7 — F1: the formula, ≈ 0.53; then the punish-the-weak-side example (P 100%, R 10% → average 55 vs F1 18)
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const W = s.sent(2).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={225} at={0}>
        <Term t="F1 SCORE" c={C.violet} />
      </Pop>
      <Pop x={540} y={335} at={s.cueS(0, "both") - 4}>
        <Txt size={40} font="body">if <span style={{ color: C.violet }}>both</span> matter, report F1</Txt>
      </Pop>
      <Pop x={540} y={560} at={s.sent(1).from - 4}>
        <Panel w={980} h={300} color={C.violet} style={{ gap: 14 }}>
          <Txt size={30} font="body" color={C.dim}>combines precision + recall (harmonic mean)</Txt>
          <Txt size={52} font="mono">F1 = 2·P·R / (P + R)</Txt>
          <div style={{ opacity: ease(frame, [s.cueS(1, "0.53.") - 6, s.cueS(1, "0.53.") + 4], [0, 1]) }}>
            <Txt size={44} font="mono">= 2·0.4·0.8 / 1.2 ≈ <span style={{ color: C.violet }}>0.53</span></Txt>
          </div>
        </Panel>
      </Pop>
      <Pop x={540} y={930} at={W - 4}>
        <Panel w={980} h={330} color={C.red} style={{ gap: 14 }}>
          <Txt size={38}>precision <span style={{ color: C.orange }}>100%</span> · recall <span style={{ color: C.green }}>10%</span></Txt>
          <div style={{ display: "flex", gap: 40 }}>
            <div style={{ textAlign: "center", opacity: ease(frame, [s.cueS(2, "average") - 4, s.cueS(2, "average") + 4], [0, 1]) }}>
              <Txt size={28} font="body" color={C.dim}>simple average</Txt>
              <Txt size={76} color={C.dim}>55</Txt>
            </div>
            <div style={{ textAlign: "center", opacity: ease(frame, [s.cueS(2, "F1") - 4, s.cueS(2, "F1") + 4], [0, 1]) }}>
              <Txt size={28} font="body" color={C.dim}>F1</Txt>
              <Txt size={76} color={C.red} glow>18</Txt>
            </div>
          </div>
          <div style={{ opacity: ease(frame, [s.cueS(2, "punishes") - 4, s.cueS(2, "punishes") + 4], [0, 1]) }}>
            <Pill color={C.red} size={28} solid>F1 PUNISHES THE WEAK SIDE</Pill>
          </div>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — ROC-AUC: the curve draws across every threshold, area fills, diagonal = coin flip
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s10");
  const D = s.cueS(1, "all,");
  const p = ease(frame, [D - 4, D + 40], [0, 1]);
  const X = (v: number) => 80 + v * 520, Y = (v: number) => 560 - v * 520;
  const roc = (f: number) => 1 - Math.pow(1 - f, 4.2);
  const pts = Array.from({ length: 41 }, (_, i) => i / 40).filter((f) => f <= p + 1e-6);
  const path = pts.map((f, i) => `${i ? "L" : "M"}${X(f)} ${Y(roc(f))}`).join(" ");
  const area = pts.length > 1 ? `${path} L${X(pts[pts.length - 1])} ${Y(0)} L${X(0)} ${Y(0)} Z` : "";
  const COIN = s.cueS(2, "coin");
  return (
    <AbsoluteFill>
      <Pop x={540} y={225} at={0}>
        <Term t="ROC-AUC" c={C.yellow} />
      </Pop>
      <Pop x={540} y={330} at={s.sent(1).from - 4}>
        <Txt size={40} font="body">tests <span style={{ color: C.yellow }}>every threshold</span>, not just one</Txt>
      </Pop>
      <Pop x={540} y={720} at={s.sent(1).from}>
        <Panel w={760} h={680} color={C.yellow}>
          <svg width={680} height={620} viewBox="0 0 680 620">
            {area ? <path d={area} fill={alpha(C.yellow, 0.18)} /> : null}
            <line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(0)} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
            <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(1)} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
            <line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(1)} stroke={alpha(C.text, 0.5)} strokeWidth={3} strokeDasharray="10 8" opacity={ease(frame, [COIN - 6, COIN + 4], [0.3, 1])} />
            {pts.length > 1 ? <path d={path} fill="none" stroke={C.yellow} strokeWidth={7} style={{ filter: `drop-shadow(0 0 8px ${C.yellow})` }} /> : null}
            <text x={X(0.5)} y={600} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={700} fontSize={24} fill={C.dim}>false alarm rate →</text>
            <text x={30} y={Y(0.5)} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={700} fontSize={24} fill={C.dim} transform={`rotate(-90 30 ${Y(0.5)})`}>fraud caught →</text>
            <g opacity={ease(frame, [D + 36, D + 46], [0, 1])}>
              <text x={X(0.62)} y={Y(0.42)} textAnchor="middle" fontFamily={theme.fonts.display} fontWeight={800} fontSize={52} fill={C.yellow}>AUC = 0.92</text>
            </g>
            <g opacity={ease(frame, [COIN - 4, COIN + 6], [0, 1])}>
              <text x={X(0.8)} y={Y(0.62)} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={26} fill={C.text} transform={`rotate(-45 ${X(0.8)} ${Y(0.62)})`}>0.5 = coin flip</text>
            </g>
          </svg>
        </Panel>
      </Pop>
      <Pop x={540} y={1150} at={s.cueS(2, "compare") - 4}>
        <Pill color={C.yellow} size={34}>use it to compare models</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — THE INTERVIEW ANSWER (save)
const ANS = [
  { k: "balanced classes", m: "Accuracy", w: "Balanced" },
  { k: "false alarms expensive (spam)", m: "Precision", w: "precision." },
  { k: "misses expensive (cancer)", m: "Recall", w: "recall." },
  { k: "need both", m: "F1 score", w: "both:" },
];
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s10");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={660} at={s.sent(0).from + 8}>
        <Panel w={1000} h={520} color={C.cyan} style={{ gap: 4 }}>
          <div style={{ width: 900, display: "flex", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, letterSpacing: "0.16em", color: C.dim, paddingBottom: 6 }}>
            <div style={{ width: 560 }}>IF…</div>
            <div>USE</div>
          </div>
          {ANS.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 6], [0, 1]);
            return (
              <div key={r.m} style={{ width: 900, display: "flex", alignItems: "center", padding: "16px 0", borderTop: `2px solid ${alpha(C.text, 0.08)}`, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 560 }}><Txt size={36} font="body">{r.k}</Txt></div>
                <div style={{ padding: "8px 20px", borderRadius: 14, background: alpha(MET[i].c, 0.2), border: `3px solid ${MET[i].c}`, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 36, color: C.text }}>{r.m}</div>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1060} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={36}>
          <Bookmark size={36} color={C.green} />
          SAVE THIS FOR YOUR INTERVIEW
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 10 — QUIZ (airport scanner → C recall) + END CARD
const OPTS = [{ l: "Accuracy", c: C.cyan }, { l: "Precision", c: C.orange }, { l: "Recall", c: C.green }, { l: "Specificity", c: C.violet }];
export const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s11");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "metric");
  const VOTE = s.cueS(0, "Vote");
  const FOL = s.sent(1).from;
  const clear = ease(frame, [FOL - 10, FOL], [0, 1]);
  return (
    <AbsoluteFill>
      {clear < 1 ? (
        <AbsoluteFill style={{ opacity: 1 - clear, transform: `translateY(${-30 * clear}px)` }}>
          <Pop x={540} y={250} at={P0 - 6}>
            <Pill color={C.yellow} size={46}>QUICK QUESTION!</Pill>
          </Pop>
          <Pop x={540} y={450} at={P0 + 4}>
            <Panel w={900} h={200} color={C.red} style={{ gap: 6 }}>
              <Txt size={42}>airport scanner</Txt>
              <Txt size={40} font="body">must <span style={{ color: C.red }}>never miss</span> a weapon</Txt>
            </Panel>
          </Pop>
          <Pop x={540} y={650} at={Wd - 8}>
            <Txt size={54} color={C.yellow} glow>which metric matters most?</Txt>
          </Pop>
          {OPTS.map((o, i) => (
            <Pop key={o.l} x={540} y={780 + i * 108} at={Wd + 4 + i * 4}>
              <div style={{ width: 720, height: 92, boxSizing: "border-box", borderRadius: 20, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(o.c, 0.8)}` }}>
                <div style={{ width: 58, height: 58, borderRadius: 29, background: o.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 34, color: C.ink }}>{"ABCD"[i]}</div>
                <Txt size={44}>{o.l}</Txt>
              </div>
            </Pop>
          ))}
          <div style={{ transform: "scale(1.35)", transformOrigin: "540px 1250px", position: "absolute", inset: 0 }}>
            <PollHint at={VOTE - 2} out={FOL - 4} y={1250} />
          </div>
        </AbsoluteFill>
      ) : null}
      {frame >= FOL - 6 ? (
        <Cta FOL={FOL} FOLW={s.cueS(1, "follow")} DATAW={s.cueS(1, "more")} SIMPLE={s.cueS(1, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
          chips={[{ l: "Confusion matrix", c: C.yellow }, { l: "Precision", c: C.orange }, { l: "Recall", c: C.green }, { l: "F1", c: C.violet }]} />
      ) : null}
    </AbsoluteFill>
  );
};
