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

// SCENE 1 — HOOK: interviewer card (🍦 ↗ + 🏊 ↗) → "Yes, they're correlated! 😎" → REJECTED → SELECTED + 4 parts → save
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const CH = [
    { t: "WHAT IT IS", w: "what", c: C.cyan },
    { t: "HOW TO CALCULATE", w: "calculate", c: C.yellow },
    { t: "HOW IT HELPS ML", w: "machine", c: C.green },
    { t: "THE TRAP", w: "trap.", c: C.red },
  ];
  const line = (c: string, d: number) => {
    const p = ease(frame, [4 + d, 40 + d], [0, 1]);
    return <path d="M10 150 C 70 140, 120 90, 250 20" stroke={c} strokeWidth={8} fill="none" strokeDasharray={300} strokeDashoffset={300 * (1 - p)} strokeLinecap="round" />;
  };
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={560} at={0}>
          <Panel w={1000} h={480} color={C.cyan} style={{ gap: 10 }}>
            <Txt size={32} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}><span style={{ fontSize: 56 }}>🍦</span><Txt size={34} color={C.yellow}>ice cream sales</Txt></div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}><span style={{ fontSize: 56 }}>🏊</span><Txt size={34} color={C.cyan}>drowning deaths</Txt></div>
              </div>
              <svg width={260} height={170} viewBox="0 0 260 170">{line(C.yellow, 0)}<g transform="translate(0 18)">{line(C.cyan, 8)}</g></svg>
            </div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: C.text, textAlign: "center" }}>“Does ice cream <span style={{ color: C.red }}>cause</span> drowning?”</div>
          </Panel>
        </Pop>
        <Pop x={540} y={1010} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 50, color: "#0A1A3A", whiteSpace: "nowrap" }}>Yes! They're correlated 😎</div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1020} size={110} />
      </div>
      {frame >= ANS - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={480} at={ANS}>
            <div style={{ textAlign: "center", fontFamily: F, fontWeight: 800, lineHeight: 1.05, whiteSpace: "nowrap" }}>
              <div style={{ fontSize: 50, color: C.text }}>the answer that gets you</div>
              <div style={{ fontSize: 110, color: C.green, textShadow: glowText(C.green, 0.6) }}>SELECTED ✓</div>
            </div>
          </Pop>
          <div style={{ position: "absolute", left: 60, right: 60, top: 640, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
            {CH.map((k, i) => {
              const at = s.cueS(2, k.w);
              const p = ease(frame, [at - 4, at + 4], [0, 1]);
              return (
                <div key={k.t} style={{ opacity: p, transform: `scale(${0.6 + 0.4 * p})`, height: 170, borderRadius: 26, background: alpha(k.c, 0.2), border: `4px solid ${k.c}`, boxShadow: `0 0 26px ${alpha(k.c, 0.4)}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, padding: "0 14px" }}>
                  <div style={{ flexShrink: 0, width: 60, height: 60, borderRadius: 30, background: k.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 34, color: C.ink }}>{i + 1}</div>
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: C.text, lineHeight: 1.1 }}>{k.t}</div>
                </div>
              );
            })}
          </div>
          <Pop x={540} y={1110} at={s.cueS(2, "Save") - 4}>
            <Pill color={C.green} size={34}>
              <Bookmark size={34} color={C.green} />
              SAVE THIS FOR YOUR INTERVIEW
            </Pill>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 2 — WHAT IT IS: −1 … +1; three scatter plots (+1, −1, 0) with an everyday example each
export const S2: React.FC = () => {
  const s = useScene("s2");
  const P = [
    { k: "pos" as const, v: "+1", t: "rise together", ex: "📚 study hours & marks", c: C.green, w: "+1:", ew: "study" },
    { k: "neg" as const, v: "−1", t: "one up, one down", ex: "🚗 car age & price", c: C.red, w: "−1:", ew: "car" },
    { k: "zero" as const, v: "0", t: "no straight line", ex: "👟 shoe size & IQ", c: C.dim, w: "0:", ew: "shoe" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="1 · WHAT IT IS" c={C.cyan} t={<>do two things <span style={{ color: C.cyan }}>move together</span>?</>} />
      </Pop>
      <Pop x={540} y={420} at={s.cueS(0, "goes") - 4}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: F, fontWeight: 800, fontSize: 56 }}>
          <span style={{ color: C.red }}>−1</span>
          <div style={{ width: 560, height: 22, borderRadius: 11, background: `linear-gradient(90deg, ${C.red}, ${alpha(C.text, 0.3)}, ${C.green})` }} />
          <span style={{ color: C.green }}>+1</span>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 530, display: "flex", justifyContent: "center", gap: 20 }}>
        {P.map((p) => {
          let at = s.sent(1).from; try { at = s.cueS(1, p.w); } catch { /* keep */ }
          return (
            <Side key={p.v} at={at - 4}>
              <Panel w={320} h={560} color={p.c} style={{ gap: 10 }}>
                <Txt size={70} color={p.c} glow>{p.v}</Txt>
                <Scatter kind={p.k} c={p.c} at={at} w={270} />
                <Txt size={30}>{p.t}</Txt>
                <div style={{ opacity: 1 }}><Txt size={24} font="body" color={C.dim} style={{ textAlign: "center", whiteSpace: "normal", width: 280 }}>{p.ex}</Txt></div>
              </Panel>
            </Side>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 3 — STEP 1: 4 students (hours, marks) → averages 2.5 hours, 65 marks
export const S3: React.FC = () => {
  const s = useScene("s3");
  const H = s.cueS(0, "Study"), M = s.cueS(0, "Marks:");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="2 · CALCULATE · STEP 1" c={C.yellow} t={<>study <span style={{ color: C.cyan }}>hours</span> vs <span style={{ color: C.orange }}>marks</span></>} />
      </Pop>
      <Cards at={[H - 4, H + 2, H + 8, H + 14]} rows={(i) => [
        { l: "hours", v: `${HRS[i]}`, c: C.cyan, at: H + i * 6 },
        { l: "marks", v: `${MKS[i]}`, c: C.orange, at: M + i * 8 },
      ]} />
      <SumBox at={s.sent(1).from - 4} c={C.violet} y={960} text={<>average: <span style={{ color: C.cyan }}>2.5 hrs</span> · <span style={{ color: C.orange }}>65 marks</span></>} tag="STEP 1 · THE AVERAGES" />
    </AbsoluteFill>
  );
};

// SCENE 4 — STEP 2: distance from the average (hours − 2.5, marks − 65)
export const S4: React.FC = () => {
  const s = useScene("s4");
  const H = s.cueS(1, "Hours:"), M = s.cueS(1, "Marks:");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 2" c={C.yellow} t={<>distance from the <span style={{ color: C.violet }}>average</span></>} />
      </Pop>
      <Cards rows={(i) => [
        { l: "hours", v: `${HRS[i]}`, c: alpha(C.cyan, 0.6), at: -10 },
        { l: "marks", v: `${MKS[i]}`, c: alpha(C.orange, 0.6), at: -10 },
        { l: "hours − 2.5", v: f1(DX[i]), c: C.cyan, at: H + 6 + i * 10 },
        { l: "marks − 65", v: f1(DY[i]), c: C.orange, at: M + 6 + i * 10 },
      ]} />
    </AbsoluteFill>
  );
};

// SCENE 5 — STEP 3: multiply the two distances → 22.5, −2.5, −2.5, 22.5 → sum 40 (TOP)
export const S5: React.FC = () => {
  const s = useScene("s5");
  const P = s.sent(1).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 3" c={C.yellow} t={<>multiply the two <span style={{ color: C.green }}>distances</span></>} />
      </Pop>
      <Cards rows={(i) => [
        { l: "hours dist.", v: f1(DX[i]), c: C.cyan, at: -10 },
        { l: "marks dist.", v: f1(DY[i]), c: C.orange, at: -10 },
        { l: "multiply", v: f1(DX[i] * DY[i]), c: C.green, at: P + 4 + i * 16, big: true },
      ]} />
      <SumBox at={s.cueS(1, "40.") - 4} c={C.green} text={<>22.5 − 2.5 − 2.5 + 22.5 = <span style={{ color: C.green }}>40</span></>} tag="TOP OF THE FORMULA" />
    </AbsoluteFill>
  );
};

// SCENE 6 — STEP 4: square & add → 5 (hours), 500 (marks) → √(5 × 500) = √2,500 = 50 (BOTTOM)
export const S6: React.FC = () => {
  const s = useScene("s6");
  const Q = s.cueS(0, "square");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 4" c={C.yellow} t={<>square the distances and <span style={{ color: C.violet }}>add</span></>} />
      </Pop>
      <Cards rows={(i) => [
        { l: "hours dist.²", v: `${DX[i] * DX[i]}`, c: C.cyan, at: Q + 6 + i * 6 },
        { l: "marks dist.²", v: `${DY[i] * DY[i]}`, c: C.orange, at: Q + 30 + i * 6 },
      ]} />
      <Pop x={540} y={880} at={s.cueS(0, "5.") - 4}>
        <div style={{ display: "flex", gap: 40, fontFamily: F, fontWeight: 800, fontSize: 50, padding: "14px 34px", borderRadius: 22, background: "rgba(14,24,64,0.92)", border: `3px solid ${alpha(C.violet, 0.6)}` }}>
          <span>hours: <span style={{ color: C.cyan }}>5</span></span>
          <span style={{ opacity: 1 }}>marks: <span style={{ color: C.orange }}>500</span></span>
        </div>
      </Pop>
      <SumBox at={s.sent(1).from - 4} c={C.violet} text={<>√(5 × 500) = √2,500 = <span style={{ color: C.violet }}>50</span></>} tag="BOTTOM OF THE FORMULA" />
    </AbsoluteFill>
  );
};

// SCENE 7 — STEP 5: r = 40 / 50 = 0.8 → strong positive (needle on the −1 … +1 scale)
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const R = s.cueS(0, "0.8.");
  const n = ease(frame, [R, R + 24], [0, 0.8]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 5" c={C.yellow} t={<>correlation = <span style={{ color: C.green }}>top</span> / <span style={{ color: C.violet }}>bottom</span></>} />
      </Pop>
      <Pop x={540} y={480} at={s.sent(0).from + 6}>
        <Txt size={80}>r = <span style={{ color: C.green }}>40</span> / <span style={{ color: C.violet }}>50</span></Txt>
      </Pop>
      <Pop x={540} y={660} at={R - 4}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 160, color: C.green, textShadow: glowText(C.green, 0.6) }}>= 0.8</div>
      </Pop>
      <Pop x={540} y={900} at={R}>
        <div style={{ width: 900 }}>
          <div style={{ position: "relative", height: 34, borderRadius: 17, background: `linear-gradient(90deg, ${C.red}, ${alpha(C.text, 0.3)}, ${C.green})` }}>
            <div style={{ position: "absolute", left: `${(n + 1) * 50}%`, top: -20, width: 16, height: 74, marginLeft: -8, borderRadius: 8, background: C.text, boxShadow: "0 0 16px #fff" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}><Txt size={36} color={C.red}>−1</Txt><Txt size={36} color={C.dim}>0</Txt><Txt size={36} color={C.green}>+1</Txt></div>
        </div>
      </Pop>
      <Pop x={540} y={1100} at={s.sent(1).from - 4}>
        <Pill color={C.green} size={42} solid>STRONG POSITIVE 📚 ↑ → MARKS ↑</Pill>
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
