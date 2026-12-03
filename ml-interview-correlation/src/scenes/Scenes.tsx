// ML Interview (unnumbered): correlation — what it is, a step-by-step Pearson calculation (hours vs marks → r = 0.8),
// 4 ML uses, and the trap (causation, non-linear). Hook: ice cream & drowning → "yes, correlated" → REJECTED.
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
const F = theme.fonts.display;

const Stamp: React.FC<{ at: number; text: string; x?: number; y: number; c?: string; size?: number }> = ({ at, text, x = 540, y, c = C.red, size = 90 }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at - 3, at + 4], [0, 1]);
  if (frame < at - 3) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(-8deg) scale(${2 - p})`, opacity: p, padding: "12px 40px", border: `8px solid ${c}`, borderRadius: 20, fontFamily: F, fontWeight: 800, fontSize: size, color: c, background: "rgba(10,14,40,0.9)", textShadow: glowText(c, 0.5), whiteSpace: "nowrap", zIndex: 5 }}>{text}</div>;
};
const Head: React.FC<{ tag: string; c: string; t: React.ReactNode }> = ({ tag, c, t }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div style={{ padding: "8px 22px", borderRadius: 999, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, letterSpacing: "0.16em", color: C.ink }}>{tag}</div>
    <Txt size={54} style={{ textAlign: "center" }}>{t}</Txt>
  </div>
);
const Formula: React.FC<{ lhs: string; top: string; bot: string; c: string }> = ({ lhs, top, bot, c }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 26, fontFamily: F, fontWeight: 800, color: C.text }}>
    <div style={{ fontSize: 64, color: c, textShadow: glowText(c, 0.4) }}>{lhs} =</div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontSize: 50, padding: "0 16px 10px" }}>{top}</div>
      <div style={{ alignSelf: "stretch", height: 6, borderRadius: 3, background: C.text }} />
      <div style={{ fontSize: 50, padding: "10px 16px 0" }}>{bot}</div>
    </div>
  </div>
);
const Chip: React.FC<{ t: string; c: string; size?: number }> = ({ t, c, size = 38 }) => (
  <div style={{ padding: "12px 24px", borderRadius: 16, background: alpha(c, 0.2), border: `4px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap" }}>{t}</div>
);


const Side: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Pop x={0} y={0} at={at} anchor="left" style={{ position: "relative", transform: "none" }}>{children}</Pop>
);
// x̄ / ȳ drawn with a real bar (the combining macron renders badly in the display font)
const Bar: React.FC<{ ch: string }> = ({ ch }) => (
  <span style={{ position: "relative", display: "inline-block", padding: "0 0.04em" }}>
    <span style={{ position: "absolute", left: "0.06em", right: "0.06em", top: "0.08em", height: "0.08em", borderRadius: "0.04em", background: "currentColor" }} />
    {ch}
  </span>
);
const XB: React.FC = () => <Bar ch="x" />;
const YB: React.FC = () => <Bar ch="y" />;
const HRS = [1, 2, 3, 4];
const MKS = [50, 70, 60, 80];
const DX = [-1.5, -0.5, 0.5, 1.5];
const DY = [-15, 5, -5, 15];
const f1 = (v: number) => (v < 0 ? `−${Math.abs(v)}` : `${v}`);
const SName = ["Asha", "Rahul", "Priya", "Kiran"];
// a student card; rows reveal on their cues
const Card: React.FC<{ i: number; rows: { l: string; v: string; c: string; at: number; big?: boolean }[] }> = ({ i, rows }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ width: 236, padding: "18px 0", borderRadius: 26, background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(C.cyan, 0.5)}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ fontSize: 48 }}>🧑‍🎓</div>
      <Txt size={28} font="body" color={C.dim}>{SName[i]}</Txt>
      {rows.map((r) => {
        const p = ease(frame, [r.at - 2, r.at + 8], [0, 1]);
        return (
          <div key={r.l} style={{ width: 210, display: "flex", flexDirection: "column", alignItems: "center", opacity: p, transform: `translateY(${(1 - p) * 12}px)` }}>
            <span style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 20, color: C.dim }}>{r.l}</span>
            <span style={{ fontFamily: F, fontWeight: 800, fontSize: r.big ? 52 : 44, color: r.c }}>{r.v}</span>
          </div>
        );
      })}
    </div>
  );
};
const Cards: React.FC<{ rows: (i: number) => { l: string; v: string; c: string; at: number; big?: boolean }[]; at?: number[] }> = ({ rows, at = [0, 0, 0, 0] }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 16 }}>
    {[0, 1, 2, 3].map((i) => <Side key={i} at={at[i]}><Card i={i} rows={rows(i)} /></Side>)}
  </div>
);
const SumBox: React.FC<{ at: number; text: React.ReactNode; tag: string; c: string; y?: number }> = ({ at, text, tag, c, y = 1080 }) => (
  <Pop x={540} y={y} at={at}>
    <Panel w={1000} h={210} color={c} style={{ gap: 10 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: C.text, whiteSpace: "nowrap" }}>{text}</div>
      <div style={{ padding: "6px 22px", borderRadius: 999, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, letterSpacing: "0.1em", color: C.ink }}>{tag}</div>
    </Panel>
  </Pop>
);
const Scatter: React.FC<{ kind: "pos" | "neg" | "zero" | "u"; c: string; at: number; w?: number }> = ({ kind, c, at, w = 280 }) => {
  const frame = useCurrentFrame();
  const pts = Array.from({ length: 14 }, (_, i) => {
    const x = 20 + i * 17;
    const n = ((i * 53) % 29) - 14;
    const y = kind === "pos" ? 210 - i * 13 + n * 0.8 : kind === "neg" ? 40 + i * 13 + n * 0.8 : kind === "u" ? 40 + ((i - 6.5) ** 2) * 3.6 + n * 0.3 : 120 + n * 5;
    return { x, y };
  });
  return (
    <svg width={w} height={w * 0.86} viewBox="0 0 270 240">
      <line x1={10} y1={230} x2={265} y2={230} stroke={alpha(C.text, 0.4)} strokeWidth={3} />
      <line x1={10} y1={230} x2={10} y2={10} stroke={alpha(C.text, 0.4)} strokeWidth={3} />
      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={8} fill={c} opacity={ease(frame, [at + i, at + i + 5], [0, 1])} />)}
    </svg>
  );
};

// SCENE 1 — HOOK: ❤️ most loved interview question + a correlation cheat sheet that builds within 4 s (+1 / −1 / 0, the
// formula, 4 ML uses, the trap), then floats and glows
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const rv = (t: number) => ease(frame, [t, t + 7], [0, 1]);
  const pop = (t: number) => ({ opacity: rv(t), transform: `scale(${0.6 + 0.4 * rv(t)})` });
  const bob = (ph: number) => Math.sin(frame * 0.07 + ph) * 6;
  const P = [
    { k: "pos" as const, v: "+1", ex: "📚 hours & marks", c: C.green, t: 10 },
    { k: "neg" as const, v: "−1", ex: "🚗 car age & price", c: C.red, t: 18 },
    { k: "zero" as const, v: "0", ex: "👟 shoe size & IQ", c: C.dim, t: 26 },
  ];
  const U = [{ i: "🎯", t: "feature selection" }, { i: "👯", t: "multicollinearity" }, { i: "🌡️", t: "heatmaps" }, { i: "🚨", t: "data leakage" }];
  return (
    <AbsoluteFill>
      <Pop x={540} y={200} at={-30}>
        <Pill color={C.red} size={32} solid>❤️ MOST LOVED INTERVIEW QUESTION</Pill>
      </Pop>
      <Pop x={540} y={300} at={-30}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 76, color: C.text, whiteSpace: "nowrap", transform: `scale(${1 + 0.02 * Math.sin(frame * 0.12)})` }}>What is <span style={{ color: C.cyan, textShadow: glowText(C.cyan, 0.5) }}>CORRELATION</span>?</div>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 18 }}>
        {P.map((p, i) => (
          <div key={p.v} style={{ ...pop(p.t), width: 320, height: 380, boxSizing: "border-box", borderRadius: 26, background: alpha(p.c, 0.12), border: `4px solid ${p.c}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, marginTop: bob(i * 2) }}>
            <Txt size={64} color={p.c} glow>{p.v}</Txt>
            <Scatter kind={p.k} c={p.c} at={p.t} w={230} />
            <Txt size={28} font="body">{p.ex}</Txt>
          </div>
        ))}
      </div>
      <div style={{ ...pop(40), position: "absolute", left: 40, right: 40, top: 790, height: 210, borderRadius: 26, background: alpha(C.yellow, 0.12), border: `4px solid ${C.yellow}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, boxShadow: `0 0 ${20 + 8 * Math.sin(frame * 0.1)}px ${alpha(C.yellow, 0.4)}` }}>
        <span style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: C.yellow }}>r =</span>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: C.text }}>Σ(x − <XB />)(y − <YB />)</div>
          <div style={{ width: 520, height: 6, borderRadius: 3, background: C.text, margin: "6px 0" }} />
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: C.text }}>√( Σ(x − <XB />)² · Σ(y − <YB />)² )</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 1030, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {U.map((u, i) => (
          <div key={u.t} style={{ ...pop(56 + i * 10), height: 96, borderRadius: 20, background: "rgba(14,24,64,0.88)", border: `3px solid ${alpha(C.green, 0.6)}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
            <span style={{ fontSize: 44 }}>{u.i}</span><Txt size={34}>{u.t}</Txt>
          </div>
        ))}
      </div>
      <Pop x={540} y={1300} at={100}>
        <div style={{ padding: "16px 34px", borderRadius: 22, background: alpha(C.red, 0.18), border: `3px solid ${C.red}`, fontFamily: F, fontWeight: 800, fontSize: 40, color: C.text, whiteSpace: "nowrap" }}>⚠️ correlation ≠ <span style={{ color: C.red }}>causation</span></div>
      </Pop>
      <Pop x={540} y={1610} at={s.cueS(1, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS CHEAT SHEET
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — WHAT IT IS: −1 … +1; then +1, −1, 0 one at a time, each with its example on the same sentence
export const S2: React.FC = () => {
  const s = useScene("s2");
  const P = [
    { k: "pos" as const, v: "+1", t: "rise together", ex: "📚 study hours & marks", c: C.green, i: 1 },
    { k: "neg" as const, v: "−1", t: "one up, one down", ex: "🚗 car age & price", c: C.red, i: 2 },
    { k: "zero" as const, v: "0", t: "no straight line", ex: "👟 shoe size & IQ", c: C.dim, i: 3 },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="1 · WHAT IT IS" c={C.cyan} t={<>do two things <span style={{ color: C.cyan }}>move together</span>?</>} />
      </Pop>
      <Pop x={540} y={420} at={s.cueS(0, "from") - 4}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: F, fontWeight: 800, fontSize: 56 }}>
          <span style={{ color: C.red }}>−1</span>
          <div style={{ width: 560, height: 22, borderRadius: 11, background: `linear-gradient(90deg, ${C.red}, ${alpha(C.text, 0.3)}, ${C.green})` }} />
          <span style={{ color: C.green }}>+1</span>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 530, display: "flex", justifyContent: "center", gap: 20 }}>
        {P.map((p) => {
          const at = s.sent(p.i).from;
          return (
            <Side key={p.v} at={at - 4}>
              <Panel w={320} h={600} color={p.c} style={{ gap: 10 }}>
                <Txt size={70} color={p.c} glow>{p.v}</Txt>
                <Scatter kind={p.k} c={p.c} at={at} w={270} />
                <Txt size={30}>{p.t}</Txt>
                <Pop x={0} y={0} at={s.cueS(p.i, "Like") - 4} anchor="left" style={{ position: "relative", transform: "none" }}>
                  <div style={{ padding: "8px 14px", borderRadius: 14, background: alpha(p.c, 0.25), border: `2px solid ${p.c}` }}><Txt size={24} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 260 }}>{p.ex}</Txt></div>
                </Pop>
              </Panel>
            </Side>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// THE TABLE: one table that grows column by column across steps 1–4; each column reveals row by row on its cue
const COLS = [
  { h: "hours (x)", v: HRS.map(String), c: C.cyan, foot: "avg 2.5" },
  { h: "marks (y)", v: MKS.map(String), c: C.orange, foot: "avg 65" },
  { h: "x − 2.5", v: DX.map(f1), c: C.cyan, foot: "" },
  { h: "y − 65", v: DY.map(f1), c: C.orange, foot: "" },
  { h: "multiply", v: DX.map((d, i) => f1(d * DY[i])), c: C.green, foot: "Σ = 40" },
  { h: "(x − 2.5)²", v: DX.map((d) => `${d * d}`), c: C.cyan, foot: "Σ = 5" },
  { h: "(y − 65)²", v: DY.map((d) => `${d * d}`), c: C.orange, foot: "Σ = 500" },
];
const CW = [118, 128, 128, 128, 150, 158, 158];
const CorrTable: React.FC<{ show: number; at: (number | undefined)[]; footAt: (number | undefined)[]; hl?: number[] }> = ({ show, at, footAt, hl = [] }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "16px 10px", borderRadius: 26, background: "rgba(14,24,64,0.92)", border: `3px solid ${alpha(C.yellow, 0.45)}` }}>
        <div style={{ display: "flex" }}>
          {COLS.map((c, k) => {
            const vis = k < show;
            const t0 = at[k] ?? -100;
            const hp = vis ? ease(frame, [t0 - 6, t0 + 2], [0, 1]) : 0;
            const on = hl.includes(k);
            return (
              <div key={k} style={{ width: CW[k], display: "flex", flexDirection: "column", alignItems: "center", borderRadius: 16, background: on ? alpha(c.c, 0.16) : "transparent", padding: "6px 0" }}>
                <div style={{ height: 60, display: "flex", alignItems: "center", textAlign: "center", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 21, color: on ? c.c : C.dim, opacity: hp }}>{c.h}</div>
                {c.v.map((v, r) => {
                  const p = vis ? ease(frame, [t0 + r * 8 - 2, t0 + r * 8 + 6], [0, 1]) : 0;
                  return <div key={r} style={{ height: 78, display: "flex", alignItems: "center", fontFamily: F, fontWeight: 800, fontSize: 40, color: c.c, opacity: p, transform: `scale(${0.7 + 0.3 * p})` }}>{v}</div>;
                })}
                <div style={{ width: "90%", height: 3, background: alpha(C.text, 0.15), margin: "4px 0", opacity: hp }} />
                <div style={{ height: 58, display: "flex", alignItems: "center", fontFamily: F, fontWeight: 800, fontSize: 28, color: C.yellow, opacity: vis && c.foot && footAt[k] !== undefined ? ease(frame, [(footAt[k] as number) - 2, (footAt[k] as number) + 8], [0, 1]) : 0 }}>{c.foot}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
const ALL = [-100, -100, -100, -100, -100, -100, -100];

// SCENE 3 — THE FORMULA first (top = multiply distances & add, bottom = √ of squared distances multiplied), then STEP 1
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const T1 = s.sent(1).from;
  const A = s.sent(2).from;
  const fp = 1 - ease(frame, [T1 - 8, T1], [0, 1]);
  const TOP = s.cueS(0, "top:"), BOT = s.cueS(0, "bottom:");
  const lit = (at: number) => ease(frame, [at - 2, at + 8], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag={fp > 0.5 ? "2 · THE FORMULA" : "CALCULATE · STEP 1"} c={C.yellow} t={fp > 0.5 ? <>Pearson correlation <span style={{ color: C.yellow }}>r</span></> : <>the <span style={{ color: C.yellow }}>averages</span></>} />
      </Pop>
      {fp > 0 ? (
        <AbsoluteFill style={{ opacity: fp }}>
          <Pop x={540} y={680} at={4}>
            <Panel w={1000} h={560} color={C.yellow} style={{ gap: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 90, color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>r =</span>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: C.green, opacity: 0.3 + 0.7 * lit(TOP) }}>Σ(x − <XB />)(y − <YB />)</div>
                  <div style={{ width: 600, height: 7, borderRadius: 4, background: C.text, margin: "8px 0" }} />
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: C.violet, opacity: 0.3 + 0.7 * lit(BOT) }}>√( Σ(x − <XB />)² · Σ(y − <YB />)² )</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 30 }}>
                <div style={{ opacity: lit(TOP), width: 440, textAlign: "center" }}><Txt size={32} color={C.green}>TOP</Txt><Txt size={28} font="body" style={{ whiteSpace: "normal" }}>multiply the distances from the average, add them up</Txt></div>
                <div style={{ opacity: lit(BOT), width: 440, textAlign: "center" }}><Txt size={32} color={C.violet}>BOTTOM</Txt><Txt size={28} font="body" style={{ whiteSpace: "normal" }}>√ of the squared distances, multiplied</Txt></div>
              </div>
            </Panel>
          </Pop>
        </AbsoluteFill>
      ) : null}
      {frame >= T1 - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - fp }}>
          <CorrTable show={2} at={[s.cueS(1, "Study"), s.cueS(1, "Marks:")]} footAt={[A + 8, A + 30]} hl={[0, 1]} />
          <SumBox at={A + 30} c={C.violet} y={1120} text={<>avg hours <span style={{ color: C.cyan }}>2.5</span> · avg marks <span style={{ color: C.orange }}>65</span></>} tag="STEP 1" />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
// SCENE 4 — STEP 2: subtract the averages → two distance columns
export const S4: React.FC = () => {
  const s = useScene("s4");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 2" c={C.yellow} t={<>subtract the <span style={{ color: C.violet }}>average</span></>} />
      </Pop>
      <CorrTable show={4} at={[-100, -100, s.cueS(1, "Hours") + 10, s.cueS(1, "Marks") + 10]} footAt={[-100, -100]} hl={[2, 3]} />
    </AbsoluteFill>
  );
};
// SCENE 5 — STEP 3: multiply → Σ = 40 (TOP)
export const S5: React.FC = () => {
  const s = useScene("s5");
  const T = s.cueS(1, "40.");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 3" c={C.yellow} t={<>multiply, row by row → <span style={{ color: C.green }}>add</span></>} />
      </Pop>
      <CorrTable show={5} at={[...ALL.slice(0, 4), s.sent(1).from]} footAt={[-100, -100, undefined, undefined, T - 4]} hl={[2, 3, 4]} />
      <SumBox at={T + 6} c={C.green} y={1120} text={<>Σ multiply = <span style={{ color: C.green }}>40</span></>} tag="TOP OF THE FORMULA" />
    </AbsoluteFill>
  );
};
// SCENE 6 — STEP 4: square both distance columns → Σ 5 and 500 → √(5 × 500) = 50 (BOTTOM)
export const S6: React.FC = () => {
  const s = useScene("s6");
  const Q = s.cueS(0, "square");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 4" c={C.yellow} t={<>square both distances → <span style={{ color: C.violet }}>add</span></>} />
      </Pop>
      <CorrTable show={7} at={[...ALL.slice(0, 5), Q + 6, Q + 40]} footAt={[-100, -100, undefined, undefined, -100, s.cueS(0, "5.") - 4, s.cueS(0, "500.") - 4]} hl={[5, 6]} />
      <SumBox at={s.sent(1).from - 4} c={C.violet} y={1120} text={<>√(5 × 500) = √2,500 = <span style={{ color: C.violet }}>50</span></>} tag="BOTTOM OF THE FORMULA" />
    </AbsoluteFill>
  );
};
// SCENE 7 — STEP 5: the full table + the formula plugged in → r = 0.8
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const R = s.cueS(0, "0.8.");
  const n = ease(frame, [R, R + 24], [0, 0.8]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 5" c={C.yellow} t={<>r = <span style={{ color: C.green }}>top</span> / <span style={{ color: C.violet }}>bottom</span></>} />
      </Pop>
      <div style={{ transform: "scale(0.82)", transformOrigin: "540px 380px", position: "absolute", inset: 0, opacity: 0.55 }}>
        <CorrTable show={7} at={ALL} footAt={[-100, -100, undefined, undefined, -100, -100, -100]} hl={[4]} />
      </div>
      <Pop x={540} y={930} at={s.sent(0).from + 4}>
        <Panel w={1000} h={230} color={C.green} style={{ flexDirection: "row", gap: 40 }}>
          <Txt size={74}>r = <span style={{ color: C.green }}>40</span> / <span style={{ color: C.violet }}>50</span></Txt>
          <div style={{ opacity: ease(frame, [R - 4, R + 4], [0, 1]), fontFamily: F, fontWeight: 800, fontSize: 130, color: C.green, textShadow: glowText(C.green, 0.6) }}>= 0.8</div>
        </Panel>
      </Pop>
      <Pop x={540} y={1120} at={s.sent(1).from - 4}>
        <div style={{ width: 900 }}>
          <div style={{ position: "relative", height: 26, borderRadius: 13, background: `linear-gradient(90deg, ${C.red}, ${alpha(C.text, 0.3)}, ${C.green})` }}>
            <div style={{ position: "absolute", left: `${(n + 1) * 50}%`, top: -16, width: 14, height: 58, marginLeft: -7, borderRadius: 7, background: C.text, boxShadow: "0 0 16px #fff" }} />
          </div>
          <div style={{ textAlign: "center", marginTop: 10 }}><Txt size={34} color={C.green}>strong positive: more hours → more marks</Txt></div>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — HOW IT HELPS ML: 4 cards, one per sentence
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const U = [
    { i: "🎯", t: "Feature selection", d: "keep features correlated with the target", c: C.green },
    { i: "👯", t: "Multicollinearity", d: "two features too correlated → drop one", c: C.orange },
    { i: "🌡️", t: "EDA heatmap", d: "see your whole dataset at a glance", c: C.cyan },
    { i: "🚨", t: "Data leakage", d: "near-perfect correlation with target = suspicious", c: C.red },
  ];
  const cur = U.reduce((a, _, i) => (frame >= s.sent(i + 1).from - 4 ? i : a), -1);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="3 · HOW IT HELPS ML" c={C.green} t={<><span style={{ color: C.green }}>4</span> ways</>} />
      </Pop>
      {U.map((u, i) => (
        <Pop key={u.t} x={540} y={450 + i * 185} at={s.sent(i + 1).from - 4}>
          <div style={{ width: 1000, height: 160, boxSizing: "border-box", borderRadius: 26, background: i === cur ? alpha(u.c, 0.2) : "rgba(14,24,64,0.85)", border: `4px solid ${i === cur ? u.c : alpha(u.c, 0.4)}`, display: "flex", alignItems: "center", gap: 24, padding: "0 28px", transform: `scale(${i === cur ? 1.02 : 0.98})` }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: u.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 40, color: C.ink }}>{i + 1}</div>
            <span style={{ fontSize: 60 }}>{u.i}</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <Txt size={44}>{u.t}</Txt>
              <Txt size={28} font="body" color={C.dim}>{u.d}</Txt>
            </div>
          </div>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

// SCENE 9 — THE TRAP: ☀️ hot weather drives both ice cream and drowning; then a U shape with r ≈ 0
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const HOT = s.cueS(0, "hot");
  const U2 = s.sent(1).from;
  const top = 1 - ease(frame, [U2 - 8, U2], [0, 1]);
  const ar = (x2: number) => { const p = ease(frame, [HOT, HOT + 14], [0, 1]); return <line x1={450} y1={150} x2={450 + (x2 - 450) * p} y2={150 + 200 * p} stroke={C.yellow} strokeWidth={8} strokeLinecap="round" />; };
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="4 · THE TRAP" c={C.red} t={top > 0.5 ? <>correlation ≠ <span style={{ color: C.red }}>causation</span></> : <>it only sees <span style={{ color: C.red }}>straight lines</span></>} />
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={720} at={4}>
          <svg width={900} height={560} viewBox="0 0 900 560">
            <g opacity={ease(frame, [HOT - 6, HOT + 4], [0, 1])}>
              <text x={450} y={120} textAnchor="middle" fontSize={110}>☀️</text>
              <text x={450} y={175} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={C.yellow}>hot weather</text>
            </g>
            {ar(170)}{ar(730)}
            <text x={170} y={440} textAnchor="middle" fontSize={100}>🍦</text>
            <text x={170} y={500} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={C.text}>ice cream ↑</text>
            <text x={730} y={440} textAnchor="middle" fontSize={100}>🏊</text>
            <text x={730} y={500} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={C.text}>drowning ↑</text>
            <line x1={260} y1={410} x2={640} y2={410} stroke={C.red} strokeWidth={6} strokeDasharray="14 10" />
            <text x={450} y={395} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={C.red}>✗ no cause</text>
          </svg>
        </Pop>
        <Pop x={540} y={1100} at={HOT + 10}>
          <Pill color={C.yellow} size={36} solid>THE HIDDEN CAUSE: HOT WEATHER</Pill>
        </Pop>
        <Pop x={540} y={400} at={s.cueS(0, "chocolate,") - 4} out={HOT - 20}>
          <Pill color={C.red} size={30} solid>🍫 CHOCOLATE + 🏅 NOBEL PRIZES = COINCIDENCE</Pill>
        </Pop>
      </div>
      {frame >= U2 - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={680} at={U2}>
            <Panel w={760} h={560} color={C.violet} style={{ gap: 10 }}>
              <Scatter kind="u" c={C.violet} at={U2 + 4} w={460} />
              <Txt size={44}>r ≈ <span style={{ color: C.red }}>0</span>, but a strong pattern</Txt>
            </Panel>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 10 — THE PERFECT ANSWER (save)
export const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s10");
  const R = [
    { k: "WHAT", t: "how strongly two variables move together, −1 to +1", c: C.cyan, w: "Correlation" },
    { k: "USE", t: "feature selection · multicollinearity · leakage", c: C.green, w: "use" },
    { k: "TRAP", t: "not causation · only linear relationships", c: C.red, w: "causation," },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={640} at={s.sent(0).from + 8}>
        <Panel w={1000} h={520} color={C.cyan} style={{ gap: 6 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "22px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 190, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>{r.k}</div>
                <Txt size={36} font="body" style={{ whiteSpace: "normal", width: 710, lineHeight: 1.25 }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1020} at={s.cueS(2, "selected.") - 4}>
        <Pill color={C.green} size={36} solid>THE ANSWER THAT GETS YOU SELECTED ✓</Pill>
      </Pop>
      <Pop x={540} y={1120} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 11 — END CARD
export const S11: React.FC = () => {
  const s = useScene("s11");
  const FOL = s.sent(0).from;
  return (
    <AbsoluteFill>
      <Cta FOL={FOL} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
        chips={[{ l: "−1 … +1", c: C.cyan }, { l: "≠ causation", c: C.red }]} />
    </AbsoluteFill>
  );
};
