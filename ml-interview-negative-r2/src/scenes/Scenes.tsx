// ML Interview (unnumbered): can R² be negative? Definition, formula, manual calculation (good model 0.85, terrible model −2.6).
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
const NAMES = ["Asha", "Rahul", "Priya", "Kiran"];
const ACT = [60, 80, 50, 90];
const fmt = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
const R2Big: React.FC<{ v: string; c: string; size?: number }> = ({ v, c, size = 120 }) => (
  <div style={{ display: "flex", alignItems: "baseline", gap: 22, fontFamily: F, fontWeight: 800, whiteSpace: "nowrap" }}>
    <span style={{ fontSize: size * 0.55, color: C.text }}>R² =</span>
    <span style={{ fontSize: size, color: c, textShadow: glowText(c, 0.6) }}>{v}</span>
  </div>
);
// SCENE 1 — HOOK: interviewer "Can R² be negative?" → "No, always 0 to 1 😎" → REJECTED → SELECTED + 4 parts → save
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const CH = [
    { t: "WHAT R² IS", w: "what", c: C.cyan },
    { t: "THE FORMULA", w: "formula,", c: C.yellow },
    { t: "MANUAL CALCULATION", w: "calculation,", c: C.green },
    { t: "WHEN IT GOES NEGATIVE", w: "negative.", c: C.red },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={540} at={0}>
          <Panel w={1000} h={400} color={C.cyan} style={{ gap: 6 }}>
            <Txt size={34} font="body" color={C.dim}>INTERVIEWER</Txt>
            <Txt size={60}>“Can</Txt>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 140, lineHeight: 1, color: C.yellow, textShadow: glowText(C.yellow, 0.6) }}>R² &lt; 0 ?”</div>
          </Panel>
        </Pop>
        <Pop x={540} y={1010} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 50, color: "#0A1A3A", whiteSpace: "nowrap" }}>No! It's always<br />between 0 and 1 😎</div>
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

// SCENE 2 — WHAT IT IS: your model vs the lazy baseline (a flat line at the average)
const Mini: React.FC<{ lazy: boolean; at: number; c: string }> = ({ lazy, at, c }) => {
  const frame = useCurrentFrame();
  const Y = (m: number) => 230 - (m - 40) * 3.6;
  const P = [58, 84, 47, 79];
  return (
    <svg width={430} height={250} viewBox="0 0 430 250">
      <line x1={20} y1={240} x2={420} y2={240} stroke={alpha(C.text, 0.4)} strokeWidth={3} />
      {lazy ? <line x1={30} y1={Y(70)} x2={410} y2={Y(70)} stroke={c} strokeWidth={6} strokeDasharray="12 8" /> : null}
      {ACT.map((a, i) => {
        const cx = 70 + i * 95; const pr = lazy ? 70 : P[i];
        return (
          <g key={i} opacity={ease(frame, [at + i * 3, at + i * 3 + 6], [0, 1])}>
            <line x1={cx} y1={Y(a)} x2={cx} y2={Y(pr)} stroke={C.red} strokeWidth={5} />
            <circle cx={cx} cy={Y(pr)} r={11} fill={c} />
            <circle cx={cx} cy={Y(a)} r={12} fill={C.text} />
          </g>
        );
      })}
    </svg>
  );
};
export const S2: React.FC = () => {
  const s = useScene("s2");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="1 · WHAT R² IS" c={C.cyan} t={<>how much <span style={{ color: C.cyan }}>variance</span> you explain</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 30 }}>
        <Side at={s.cueS(0, "lazy") - 4}>
          <Panel w={480} h={420} color={C.violet} style={{ gap: 8 }}>
            <Txt size={34}>😴 lazy baseline</Txt>
            <Mini lazy at={s.sent(1).from} c={C.violet} />
            <Txt size={30} font="body" color={C.violet}>predicts the average for all</Txt>
          </Panel>
        </Side>
        <Side at={s.cueS(0, "model") - 4}>
          <Panel w={480} h={420} color={C.cyan} style={{ gap: 8 }}>
            <Txt size={34}>🤖 your model</Txt>
            <Mini lazy={false} at={s.cueS(0, "model")} c={C.cyan} />
            <Txt size={30} font="body" color={C.cyan}>its own predictions</Txt>
          </Panel>
        </Side>
      </div>
      <Pop x={540} y={950} at={s.sent(1).from + 20}>
        <Txt size={40} font="body">R² = how much <span style={{ color: C.cyan }}>you</span> beat the <span style={{ color: C.violet }}>lazy guess</span></Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — THE FORMULA: R² = 1 − SS_res / SS_tot, with each part labelled in words
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const M = s.cueS(0, "minus");
  const D = s.cueS(0, "divided");
  const lab = (at: number) => ease(frame, [at - 2, at + 8], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="2 · THE FORMULA" c={C.yellow} t={<>one line to <span style={{ color: C.yellow }}>remember</span></>} />
      </Pop>
      <Pop x={540} y={620} at={4}>
        <Panel w={1000} h={480} color={C.yellow}>
          <div style={{ display: "flex", alignItems: "center", gap: 26, fontFamily: F, fontWeight: 800, color: C.text }}>
            <span style={{ fontSize: 90, color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>R² =</span>
            <span style={{ fontSize: 90 }}>1 −</span>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ fontSize: 70, color: C.cyan, opacity: 0.25 + 0.75 * lab(M) }}>SS<sub style={{ fontSize: 34 }}>res</sub></div>
              <div style={{ width: 260, height: 7, borderRadius: 4, background: C.text }} />
              <div style={{ fontSize: 70, color: C.violet, opacity: 0.25 + 0.75 * lab(D) }}>SS<sub style={{ fontSize: 34 }}>tot</sub></div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 40, marginTop: 20 }}>
            <div style={{ opacity: lab(M), textAlign: "center" }}><Txt size={30} font="body" color={C.cyan}>SS<sub>res</sub> = your model's</Txt><Txt size={30} font="body" color={C.cyan}>squared errors</Txt></div>
            <div style={{ opacity: lab(D), textAlign: "center" }}><Txt size={30} font="body" color={C.violet}>SS<sub>tot</sub> = the baseline's</Txt><Txt size={30} font="body" color={C.violet}>squared errors</Txt></div>
          </div>
        </Panel>
      </Pop>
      <Pop x={540} y={1010} at={s.sent(1).from - 4}>
        <Txt size={42} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 940, lineHeight: 1.3 }}>how much smaller are <span style={{ color: C.cyan }}>your mistakes</span> than the <span style={{ color: C.violet }}>lazy guess</span>?</Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// the house calculator: 3 house cards; rows (prediction · error · squared) reveal on their cues; total under them
const HP = [40, 50, 60];
const House: React.FC<{ i: number; c: string; pred?: number; pAt?: number; eAt?: number; sqAt?: number; hl?: boolean }> = ({ i, c, pred, pAt = 1e9, eAt = 1e9, sqAt = 1e9, hl }) => {
  const frame = useCurrentFrame();
  const o = (at: number) => ease(frame, [at - 2, at + 8], [0, 1]);
  const e = pred === undefined ? 0 : HP[i] - pred;
  const row = (label: string, v: React.ReactNode, col: string, op: number, big = false) => (
    <div style={{ width: 280, display: "flex", justifyContent: "space-between", alignItems: "baseline", opacity: op, transform: `translateY(${(1 - op) * 14}px)` }}>
      <span style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, color: C.dim }}>{label}</span>
      <span style={{ fontFamily: F, fontWeight: 800, fontSize: big ? 58 : 48, color: col }}>{v}</span>
    </div>
  );
  return (
    <div style={{ width: 310, padding: "22px 0", borderRadius: 28, background: hl ? alpha(c, 0.18) : "rgba(14,24,64,0.9)", border: `4px solid ${hl ? c : alpha(c, 0.5)}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{ fontSize: 60 }}>🏠</div>
      <Txt size={28} font="body" color={C.dim}>house {i + 1}</Txt>
      {row("actual", HP[i], C.text, 1)}
      {pred !== undefined ? row("predicts", pred, c, o(pAt)) : null}
      {pred !== undefined ? row("error", fmt(e), e < 0 ? C.orange : e > 0 ? C.yellow : C.dim, o(eAt)) : null}
      {pred !== undefined ? row("squared", e * e, c, o(sqAt), true) : null}
    </div>
  );
};
const Houses: React.FC<{ c: string; pred?: number[]; pAt?: number[]; eAt?: number[]; sqAt?: number[]; appear?: number[]; hl?: number }> = ({ c, pred, pAt, eAt, sqAt, appear = [0, 0, 0], hl }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 26 }}>
    {HP.map((_, i) => (
      <Side key={i} at={appear[i]}>
        <House i={i} c={c} pred={pred?.[i]} pAt={pAt?.[i]} eAt={eAt?.[i]} sqAt={sqAt?.[i]} hl={hl === i} />
      </Side>
    ))}
  </div>
);
const Sum: React.FC<{ at: number; text: React.ReactNode; tag: string; c: string; y?: number }> = ({ at, text, tag, c, y = 1050 }) => (
  <Pop x={540} y={y} at={at}>
    <Panel w={1000} h={220} color={c} style={{ gap: 10 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: C.text, whiteSpace: "nowrap" }}>{text}</div>
      <div style={{ padding: "6px 22px", borderRadius: 999, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, letterSpacing: "0.1em", color: C.ink }}>{tag}</div>
    </Panel>
  </Pop>
);

// SCENE 4 — STEP 1: 3 houses (Rs 40, 50, 60 lakh) → average 50
export const S4: React.FC = () => {
  const s = useScene("s4");
  const A = s.cueS(0, "Actual");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="MANUAL CALCULATION · STEP 1" c={C.green} t={<>3 houses, prices in <span style={{ color: C.green }}>Rs lakh</span></>} />
      </Pop>
      <Houses c={C.green} appear={[A, A + 8, A + 16]} />
      <Sum at={s.sent(1).from - 4} c={C.violet} y={880} text={<>(40 + 50 + 60) ÷ 3 = <span style={{ color: C.violet }}>50</span></>} tag="THE AVERAGE" />
    </AbsoluteFill>
  );
};

// SCENE 5 — STEP 2: baseline predicts 50 → −10, 0, 10 → 100, 0, 100 → 200 (bottom of the formula)
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const H1 = s.sent(1).from, H2 = s.cueS(1, "2:"), H3 = s.cueS(1, "3:");
  const hl = frame >= H3 - 4 ? 2 : frame >= H2 - 4 ? 1 : frame >= H1 - 4 ? 0 : undefined;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 2 · THE LAZY BASELINE" c={C.violet} t={<>predict <span style={{ color: C.violet }}>50</span> for every house</>} />
      </Pop>
      <Houses c={C.violet} pred={[50, 50, 50]} pAt={[8, 12, 16]} eAt={[H1, H2, H3]} sqAt={[H1 + 30, H2 + 4, H3 + 30]} hl={frame < s.sent(2).from - 4 ? hl : undefined} />
      <Sum at={s.sent(2).from - 4} c={C.violet} text={<>100 + 0 + 100 = <span style={{ color: C.violet }}>200</span></>} tag="BOTTOM OF THE FORMULA" />
    </AbsoluteFill>
  );
};

// SCENE 6 — STEP 3: model predicts 42, 49, 57 → −2, 1, 3 → 4, 1, 9 → 14 (top of the formula)
export const S6: React.FC = () => {
  const s = useScene("s6");
  const P = s.cueS(0, "predicts"), E = s.sent(1).from, Q = s.cueS(1, "Squared:");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 3 · OUR MODEL" c={C.cyan} t={<>a <span style={{ color: C.green }}>good</span> model</>} />
      </Pop>
      <Houses c={C.cyan} pred={[42, 49, 57]} pAt={[P + 6, P + 18, P + 30]} eAt={[E + 10, E + 22, E + 34]} sqAt={[Q + 6, Q + 18, Q + 30]} />
      <Sum at={s.sent(2).from - 4} c={C.cyan} text={<>4 + 1 + 9 = <span style={{ color: C.cyan }}>14</span></>} tag="TOP OF THE FORMULA" />
    </AbsoluteFill>
  );
};

// a big step-by-step equation: lines reveal on their cues
const Steps2: React.FC<{ lines: { t: React.ReactNode; at: number }[]; y?: number }> = ({ lines, y = 420 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
      {lines.map((l, i) => {
        const p = ease(frame, [l.at - 2, l.at + 8], [0, 1]);
        return <div key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: F, fontWeight: 800, fontSize: 72, color: C.text, whiteSpace: "nowrap" }}>{l.t}</div>;
      })}
    </div>
  );
};

// SCENE 7 — STEP 4: R² = 1 − 14/200 = 1 − 0.07 = 0.93 → explains 93% of the variance
export const S7: React.FC = () => {
  const s = useScene("s7");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 4 · PLUG IN" c={C.yellow} t={<>R² = 1 − <span style={{ color: C.cyan }}>top</span> / <span style={{ color: C.violet }}>bottom</span></>} />
      </Pop>
      <Steps2 lines={[
        { t: <>R² = 1 − <span style={{ color: C.cyan }}>14</span> / <span style={{ color: C.violet }}>200</span></>, at: s.sent(0).from + 10 },
        { t: <>= 1 − <span style={{ color: C.yellow }}>0.07</span></>, at: s.cueS(0, "0.07.") - 2 },
        { t: <>= <span style={{ color: C.green, fontSize: 130 }}>0.93</span></>, at: s.cueS(1, "0.93.") - 4 },
      ]} />
      <Pop x={540} y={1060} at={s.cueS(1, "explains") - 4}>
        <Pill color={C.green} size={42} solid>EXPLAINS 93% OF THE VARIANCE ✓</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — THE BACKWARDS MODEL: predicts 60, 50, 40 → −20, 0, 20 → 400, 0, 400 → 800
export const S8: React.FC = () => {
  const s = useScene("s8");
  const P = s.cueS(0, "predicts"), E = s.cueS(1, "errors"), Q = s.cueS(1, "Squared:");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="NOW, A TERRIBLE MODEL" c={C.red} t={<>exactly <span style={{ color: C.red }}>backwards</span> 🙃</>} />
      </Pop>
      <Houses c={C.red} pred={[60, 50, 40]} pAt={[P + 6, P + 18, P + 30]} eAt={[E + 8, E + 20, E + 32]} sqAt={[Q + 6, Q + 18, Q + 30]} />
      <Sum at={s.cueS(1, "Total:") - 4} c={C.red} text={<>400 + 0 + 400 = <span style={{ color: C.red }}>800</span></>} tag="THE NEW TOP" />
    </AbsoluteFill>
  );
};

// SCENE 9 — NEGATIVE: R² = 1 − 800/200 = 1 − 4 = −3 → NEGATIVE! · 4× worse than the lazy guess
export const S9: React.FC = () => {
  const s = useScene("s9");
  const N = s.sent(1).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="PLUG IN AGAIN" c={C.red} t={<>R² = 1 − <span style={{ color: C.red }}>top</span> / <span style={{ color: C.violet }}>bottom</span></>} />
      </Pop>
      <Steps2 lines={[
        { t: <>R² = 1 − <span style={{ color: C.red }}>800</span> / <span style={{ color: C.violet }}>200</span></>, at: s.sent(0).from + 6 },
        { t: <>= 1 − <span style={{ color: C.yellow }}>4</span></>, at: s.cueS(0, "4.") - 2 },
        { t: <>= <span style={{ color: C.red, fontSize: 140, textShadow: glowText(C.red, 0.6) }}>−3</span></>, at: s.cueS(0, "−3.") - 4 },
      ]} />
      <Stamp at={N} text="NEGATIVE!" y={1010} size={96} />
      <Pop x={540} y={1180} at={N + 30}>
        <Txt size={38} font="body">mistakes <span style={{ color: C.red }}>4× bigger</span> than the lazy guess</Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 10 — WHAT IT MEANS + WHEN: the R² scale (no floor) → 4 causes → training data with an intercept stays 0–1
export const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s10");
  const X = (v: number) => 140 + ((v + 3.2) / 4.2) * 700;
  const CAUSES = [
    { t: "🧪 test data", w: "test" },
    { t: "🎯 overfitting", w: "overfits," },
    { t: "✂️ no intercept", w: "intercept," },
    { t: "❌ wrong model", w: "wrong" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="4 · WHEN R² GOES NEGATIVE" c={C.red} t={<>worse than <span style={{ color: C.violet }}>predicting the average</span></>} />
      </Pop>
      <Pop x={540} y={500} at={4}>
        <Panel w={1000} h={260} color={C.violet}>
          <svg width={940} height={200} viewBox="0 0 940 200">
            <rect x={X(0)} y={70} width={X(1) - X(0)} height={50} rx={10} fill={alpha(C.green, 0.3)} />
            <rect x={20} y={70} width={X(0) - 20} height={50} rx={10} fill={alpha(C.red, 0.25)} />
            <line x1={20} y1={95} x2={X(1)} y2={95} stroke={C.text} strokeWidth={5} />
            <path d="M36 80 L16 95 L36 110" stroke={C.text} strokeWidth={5} fill="none" />
            <line x1={X(1) + 4} y1={50} x2={X(1) + 4} y2={140} stroke={C.yellow} strokeWidth={8} />
            <text x={X(1) - 4} y={40} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={28} fill={C.yellow}>max 1</text>
            {[{ v: 0, l: "0", c: C.text }, { v: 0.93, l: "0.93", c: C.green }, { v: -3, l: "−3", c: C.red }].map((t) => (
              <g key={t.l}><circle cx={X(t.v)} cy={95} r={12} fill={t.c} /><text x={X(t.v)} y={170} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={36} fill={t.c}>{t.l}</text></g>
            ))}
            <text x={70} y={40} fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.red}>no minimum ←</text>
          </svg>
        </Panel>
      </Pop>
      <div style={{ position: "absolute", left: 60, right: 60, top: 680, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {CAUSES.map((c) => {
          const at = s.cueS(1, c.w);
          const p = ease(frame, [at - 4, at + 4], [0, 1]);
          return <div key={c.t} style={{ opacity: p, transform: `scale(${0.7 + 0.3 * p})`, height: 120, borderRadius: 22, background: alpha(C.red, 0.15), border: `3px solid ${C.red}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Txt size={40}>{c.t}</Txt></div>;
        })}
      </div>
      <Pop x={540} y={1050} at={s.sent(2).from - 4}>
        <Panel w={1000} h={150} color={C.green}>
          <Txt size={34}>training data + linear regression with intercept → <span style={{ color: C.green }}>0 to 1</span></Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 11 — THE PERFECT ANSWER (save)
export const S11: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s11");
  const R = [
    { k: "YES", t: "R² can be negative", c: C.green, w: "Yes," },
    { k: "FORMULA", t: "1 − model's squared errors / baseline's", c: C.yellow, w: "minus" },
    { k: "WHEN", t: "worse than predicting the mean (often on test data)", c: C.red, w: "mean," },
    { k: "RANGE", t: "max 1, no minimum", c: C.violet, w: "maximum" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={660} at={s.sent(0).from + 8}>
        <Panel w={1000} h={580} color={C.cyan} style={{ gap: 6 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "18px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 210, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>{r.k}</div>
                <Txt size={34} font="body" style={{ whiteSpace: "normal", width: 690, lineHeight: 1.25 }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1050} at={s.cueS(2, "selected.") - 4}>
        <Pill color={C.green} size={36} solid>THE ANSWER THAT GETS YOU SELECTED ✓</Pill>
      </Pop>
      <Pop x={540} y={1150} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 12 — END CARD (quiz dropped for time)
export const S12: React.FC = () => {
  const s = useScene("s12");
  const FOL = s.sent(0).from;
  return (
    <AbsoluteFill>
      <Cta FOL={FOL} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
        chips={[{ l: "R² ≤ 1", c: C.green }, { l: "can be < 0", c: C.red }]} />
    </AbsoluteFill>
  );
};
