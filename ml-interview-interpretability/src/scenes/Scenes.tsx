// ML Interview (unnumbered): simple vs complex models, the interpretability angle.
// Running example: Ravi's loan; a logistic-regression loan model with 5 features and readable coefficients.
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


const GlassBox: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={300 * s} height={240 * s} viewBox="0 0 300 240">
    <rect x={10} y={10} width={280} height={220} rx={24} fill={alpha(C.cyan, 0.12)} stroke={C.cyan} strokeWidth={6} />
    {[[50, 180], [90, 160], [120, 150], [160, 120], [200, 100], [240, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y + ((i * 17) % 13) - 6} r={9} fill={C.text} />)}
    <line x1={35} y1={195} x2={265} y2={55} stroke={C.yellow} strokeWidth={8} strokeLinecap="round" />
  </svg>
);
const BlackBox: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={300 * s} height={240 * s} viewBox="0 0 300 240">
    <rect x={10} y={10} width={280} height={220} rx={24} fill="#05070F" stroke={alpha(C.text, 0.5)} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => { const x = 45 + (i % 4) * 70; const y = 40 + Math.floor(i / 4) * 62; return <path key={i} d={`M${x} ${y} L${x - 22} ${y + 40} H${x + 22} Z`} fill={alpha(C.green, 0.35)} />; })}
    <text x={150} y={150} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={120} fill={C.red}>?</text>
  </svg>
);
const Side: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Pop x={0} y={0} at={at} anchor="left" style={{ position: "relative", transform: "none" }}>{children}</Pop>
);

// SCENE 1 — HOOK: LOAN REJECTED → WHY? → "the model says no" (black box, XGBoost) → simple vs complex → INTERPRETABILITY
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const WHY = s.cueS(0, "why?");
  const NO = s.cueS(1, "no.");
  const XG = s.cueS(1, "XGBoost.");
  const Q = s.sent(2).from;
  const INT = s.cueS(2, "interpretability.");
  const top = 1 - ease(frame, [Q - 8, Q], [0, 1]);
  const shake = frame < 14 ? Math.sin(frame * 2.4) * (14 - frame) * 0.8 : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={420} at={0}>
          <div style={{ transform: `translateX(${shake}px)`, width: 860, padding: "34px 40px", borderRadius: 40, background: "#F8FAFC", boxShadow: "0 20px 60px rgba(0,0,0,0.55)", display: "flex", alignItems: "center", gap: 30 }}>
            <div style={{ width: 120, height: 120, borderRadius: 30, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 80, color: "#fff" }}>✗</div>
            <div>
              <div style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 30, color: "#64748B" }}>BANK · Ravi Kumar</div>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 76, color: "#B91C1C", lineHeight: 1.05 }}>LOAN REJECTED</div>
            </div>
          </div>
        </Pop>
        <Pop x={540} y={690} at={WHY - 4}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 150, color: C.yellow, textShadow: glowText(C.yellow, 0.7) }}>WHY?</div>
        </Pop>
        <Pop x={540} y={1000} at={s.sent(1).from - 4}>
          <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
            <BlackBox />
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Txt size={50}>“the model</Txt>
              <Txt size={50} color={C.red}>says no.” 🤷</Txt>
              <div style={{ opacity: ease(frame, [XG - 4, XG + 4], [0, 1]) }}><Chip t="XGBoost" c={C.green} size={40} /></div>
            </div>
          </div>
        </Pop>
        <Stamp at={NO + 10} text="CAN'T EXPLAIN" x={540} y={1200} size={70} />
      </div>
      {frame >= Q - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={250} at={Q}>
            <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
          </Pop>
          <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", gap: 50 }}>
            <Side at={s.cueS(2, "simple") - 4}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}><GlassBox /><Txt size={44} color={C.cyan}>SIMPLE</Txt><Txt size={28} font="body" color={C.dim}>logistic regression</Txt></div>
            </Side>
            <Side at={s.cueS(2, "complex") - 4}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}><BlackBox /><Txt size={44} color={C.green}>COMPLEX</Txt><Txt size={28} font="body" color={C.dim}>XGBoost</Txt></div>
            </Side>
          </div>
          <Pop x={540} y={900} at={INT - 4}>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 92, color: C.yellow, textShadow: glowText(C.yellow, 0.6) }}>INTERPRETABILITY</div>
          </Pop>
          <Pop x={540} y={1080} at={s.cueS(2, "Save") - 4}>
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

// SCENE 2 — DEFINITION + the customer test
export const S2: React.FC = () => {
  const s = useScene("s2");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE DEFINITION" c={C.yellow} t={<span style={{ color: C.yellow }}>interpretability</span>} />
      </Pop>
      <Pop x={540} y={490} at={s.cueS(0, "human") - 6}>
        <Panel w={1000} h={230} color={C.yellow}>
          <Txt size={42} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 920, lineHeight: 1.3 }}>how easily a <span style={{ color: C.yellow }}>human</span> can understand <span style={{ color: C.cyan }}>why</span> a model made a prediction</Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={760} at={s.sent(1).from - 4}>
        <Pill color={C.cyan} size={36} solid>THE TEST</Pill>
      </Pop>
      <Pop x={540} y={950} at={s.cueS(1, "explain") - 4}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ fontSize: 120 }}>🏦</div>
          <div style={{ padding: "22px 34px", borderRadius: 30, background: "#F8FAFC", fontFamily: F, fontWeight: 800, fontSize: 44, color: "#0A1A3A", whiteSpace: "nowrap" }}>“rejected because…”</div>
          <div style={{ fontSize: 120 }}>🧑</div>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — THE LOAN MODEL: 5 features appear on their words → one coefficient each
const FEATS = [
  { n: "Credit score", w: "Credit", c: C.cyan, i: "💳" },
  { n: "Monthly income", w: "monthly", c: C.green, i: "💰" },
  { n: "EMI burden", w: "EMI", c: C.orange, i: "📉" },
  { n: "Late payments", w: "late", c: C.red, i: "⏰" },
  { n: "Years in job", w: "years", c: C.violet, i: "💼" },
];
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const CO = s.cueS(1, "coefficient");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE LOAN MODEL" c={C.cyan} t={<><span style={{ color: C.cyan }}>logistic regression</span> · 5 features</>} />
      </Pop>
      {FEATS.map((f, i) => (
        <Pop key={f.n} x={540} y={440 + i * 140} at={s.cueS(1, f.w) - 4}>
          <Panel w={960} h={120} color={f.c} style={{ flexDirection: "row", justifyContent: "flex-start", gap: 26, padding: "0 30px" }}>
            <div style={{ fontSize: 56 }}>{f.i}</div>
            <Txt size={46}>{f.n}</Txt>
            <div style={{ marginLeft: "auto", opacity: ease(frame, [CO - 2 + i * 3, CO + 6 + i * 3], [0, 1]) }}>
              <div style={{ padding: "8px 22px", borderRadius: 14, background: f.c, fontFamily: theme.fonts.mono, fontWeight: 800, fontSize: 38, color: C.ink }}>β{i + 1}</div>
            </div>
          </Panel>
        </Pop>
      ))}
      <Pop x={540} y={1170} at={CO}>
        <Pill color={C.yellow} size={34}>one coefficient (β) per feature</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — HOW TO READ: sign = direction (+ helps, − hurts); e^β = odds multiplier
export const S4: React.FC = () => {
  const s = useScene("s4");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="HOW TO READ A COEFFICIENT" c={C.green} t={<>2 simple rules</>} />
      </Pop>
      <Pop x={540} y={430} at={s.cueS(0, "sign") - 4}>
        <Txt size={46}>① the <span style={{ color: C.yellow }}>sign</span> = direction</Txt>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", gap: 30 }}>
        <Side at={s.cueS(0, "Plus") - 4}><Panel w={470} h={200} color={C.green} style={{ gap: 6 }}><Txt size={90} color={C.green} glow>+</Txt><Txt size={38}>helps approval ✓</Txt></Panel></Side>
        <Side at={s.cueS(0, "minus") - 4}><Panel w={470} h={200} color={C.red} style={{ gap: 6 }}><Txt size={90} color={C.red} glow>−</Txt><Txt size={38}>hurts approval ✗</Txt></Panel></Side>
      </div>
      <Pop x={540} y={800} at={s.cueS(1, "power") - 6}>
        <Txt size={46}>② <span style={{ color: C.yellow }}>e^β</span> = how much the odds change</Txt>
      </Pop>
      <Pop x={540} y={980} at={s.cueS(1, "odds") - 4}>
        <Panel w={1000} h={220} color={C.yellow} style={{ flexDirection: "row", gap: 40 }}>
          <div style={{ textAlign: "center" }}><Txt size={34} font="body" color={C.dim}>e^β &gt; 1</Txt><Txt size={46} color={C.green}>odds go up</Txt></div>
          <div style={{ width: 3, height: 140, background: alpha(C.text, 0.2) }} />
          <div style={{ textAlign: "center" }}><Txt size={34} font="body" color={C.dim}>e^β = 1</Txt><Txt size={46} color={C.dim}>no effect</Txt></div>
          <div style={{ width: 3, height: 140, background: alpha(C.text, 0.2) }} />
          <div style={{ textAlign: "center" }}><Txt size={34} font="body" color={C.dim}>e^β &lt; 1</Txt><Txt size={46} color={C.red}>odds go down</Txt></div>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 5 — THE 5 COEFFICIENTS: rows light up one per sentence, with an odds-multiplier bar around 1×
const COEF = [
  { n: "Credit score", u: "per +50 points", b: "+0.8", m: 2.2, t: "odds × 2.2", c: C.cyan },
  { n: "Income", u: "per +Rs 10,000", b: "+0.4", m: 1.5, t: "odds × 1.5", c: C.green },
  { n: "EMI burden", u: "per +10% of income", b: "−0.7", m: 0.5, t: "odds halve", c: C.orange },
  { n: "Late payments", u: "per late payment", b: "−0.9", m: 0.4, t: "odds × 0.4 🚩", c: C.red },
  { n: "Years in job", u: "per year", b: "+0.2", m: 1.2, t: "odds × 1.2", c: C.violet },
];
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const cur = COEF.reduce((k, _, i) => (frame >= s.sent(i).from - 4 ? i : k), -1);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE 5 COEFFICIENTS" c={C.cyan} t={<>what each <span style={{ color: C.cyan }}>β</span> means</>} />
      </Pop>
      {COEF.map((r, i) => {
        const at = s.sent(i).from - 4;
        const p = ease(frame, [at, at + 8], [0, 1]);
        const bar = ease(frame, [at + 8, at + 26], [0, 1]);
        const pos = r.m >= 1;
        const len = (pos ? Math.min((r.m - 1) / 1.2, 1) : (1 - r.m) / 0.6) * 150 * bar;
        const on = i === cur;
        return (
          <div key={r.n} style={{ position: "absolute", left: 40, top: 390 + i * 165, width: 1000, height: 145, boxSizing: "border-box", borderRadius: 24, opacity: p * (on ? 1 : 0.55), transform: `scale(${on ? 1.02 : 0.97})`, background: on ? alpha(r.c, 0.18) : "rgba(14,24,64,0.75)", border: `4px solid ${on ? r.c : alpha(r.c, 0.4)}`, boxShadow: on ? `0 0 30px ${alpha(r.c, 0.4)}` : undefined, display: "flex", alignItems: "center", padding: "0 26px", gap: 20 }}>
            <div style={{ width: 300 }}>
              <Txt size={38}>{r.n}</Txt>
              <Txt size={24} font="body" color={C.dim}>{r.u}</Txt>
            </div>
            <div style={{ width: 150, textAlign: "center", fontFamily: theme.fonts.mono, fontWeight: 800, fontSize: 52, color: pos ? C.green : C.red }}>{r.b}</div>
            <svg width={240} height={60} viewBox="40 0 240 60">
              <line x1={160} y1={6} x2={160} y2={54} stroke={alpha(C.text, 0.6)} strokeWidth={3} />
              <rect x={pos ? 160 : 160 - len * 0.75} y={16} width={len * 0.75} height={28} rx={8} fill={pos ? C.green : C.red} />
            </svg>
            <div style={{ flex: 1 }}><Txt size={32} color={pos ? C.green : C.red}>{r.t}</Txt></div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// SCENE 6 — RAVI EXPLAINED: his values, the two red flags light up, then "what to fix"
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const L = s.cueS(0, "late");
  const E = s.cueS(0, "EMIs");
  const FIX = s.cueS(1, "fix.");
  const R = [
    { n: "Credit score", v: "720", bad: false, at: 0 },
    { n: "Income", v: "Rs 40,000", bad: false, at: 0 },
    { n: "EMI burden", v: "50% 🚩", bad: true, at: E },
    { n: "Late payments", v: "2 🚩", bad: true, at: L },
    { n: "Years in job", v: "3", bad: false, at: 0 },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="RAVI, EXPLAINED" c={C.red} t={<>why was Ravi <span style={{ color: C.red }}>rejected</span>?</>} />
      </Pop>
      <Pop x={540} y={640} at={4}>
        <Panel w={960} h={560} color={C.cyan} style={{ gap: 4 }}>
          {R.map((r) => {
            const hot = r.bad && frame >= r.at - 2;
            return (
              <div key={r.n} style={{ width: 880, boxSizing: "border-box", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 24px", borderRadius: 16, background: hot ? alpha(C.red, 0.22) : "transparent", border: `3px solid ${hot ? C.red : "transparent"}`, transform: hot && frame < r.at + 12 ? `scale(${1 + 0.04 * Math.sin((frame - r.at) * 0.5)})` : undefined }}>
                <Txt size={40}>{r.n}</Txt>
                <Txt size={44} font="mono" color={hot ? C.red : C.text}>{r.v}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1060} at={FIX - 6}>
        <Panel w={960} h={180} color={C.green} style={{ gap: 8 }}>
          <Txt size={32} font="body" color={C.dim}>WHAT RAVI CAN FIX</Txt>
          <Txt size={42} color={C.green}>pay on time · cut EMIs below 30%</Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 7 — XGBOOST: hundreds of trees voting, +3% accuracy, but "why?" → no answer
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const P3 = s.cueS(0, "3%");
  const WHY = s.cueS(1, "why,");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="NOW, XGBOOST" c={C.green} t={<>hundreds of <span style={{ color: C.green }}>trees</span> voting</>} />
      </Pop>
      <svg style={{ position: "absolute", left: 90, top: 380 }} width={900} height={400} viewBox="0 0 900 400">
        {Array.from({ length: 40 }, (_, i) => {
          const x = 50 + (i % 10) * 90, y = 40 + Math.floor(i / 10) * 95;
          const p = ease(frame, [4 + i * 0.8, 10 + i * 0.8], [0, 1]);
          return <g key={i} opacity={p} transform={`translate(${x} ${y}) scale(${p})`}><path d="M0 0 L-28 50 H28 Z" fill={alpha(C.green, 0.6)} /><rect x={-5} y={50} width={10} height={16} fill={alpha(C.orange, 0.7)} /></g>;
        })}
      </svg>
      <Pop x={540} y={860} at={P3 - 4}>
        <Pill color={C.green} size={40} solid>+3% ACCURACY</Pill>
      </Pop>
      <Pop x={540} y={1060} at={WHY - 4}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ padding: "18px 30px", borderRadius: 26, background: "#F8FAFC", fontFamily: F, fontWeight: 800, fontSize: 46, color: "#0A1A3A" }}>“why?”</div>
          <Txt size={50}>→</Txt>
          <Txt size={110} color={C.red} glow>?</Txt>
          <Txt size={34} font="body" color={C.dim}>no coefficients</Txt>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — WHEN TO USE WHICH: simple (must explain) vs XGBoost (accuracy, nobody asks) → the SHAP twist
export const S8: React.FC = () => {
  const s = useScene("s8");
  const col = (title: string, c: string, box: React.ReactNode, items: string[], at: number) => (
    <Side at={at}>
      <Panel w={480} h={560} color={c} style={{ gap: 12, justifyContent: "flex-start", paddingTop: 26 }}>
        {box}
        <Txt size={40} color={c}>{title}</Txt>
        {items.map((t) => <Txt key={t} size={34} font="body">{t}</Txt>)}
      </Panel>
    </Side>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="SO, WHEN?" c={C.yellow} t={<>explain it, or just <span style={{ color: C.green }}>get it right</span>?</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 30 }}>
        {col("MUST EXPLAIN", C.cyan, <GlassBox s={0.6} />, ["🏦 loans", "🏥 healthcare", "🛡️ insurance", "👔 hiring"], s.cueS(0, "simple") - 4)}
        {col("ACCURACY FIRST", C.green, <BlackBox s={0.6} />, ["🚨 fraud detection", "🎬 recommendations", "🛵 delivery time"], s.sent(1).from - 4)}
      </div>
      <Pop x={540} y={1100} at={s.cueS(2, "SHAP") - 4}>
        <Panel w={1000} h={190} color={C.yellow} style={{ gap: 8 }}>
          <Txt size={40}>twist: <span style={{ color: C.yellow }}>SHAP</span> explains XGBoost…</Txt>
          <Txt size={34} font="body" color={C.dim}>…approximately → regulated decisions stay simple</Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — THE PERFECT ANSWER (save)
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const R = [
    { k: "START", t: "with a simple baseline", c: C.violet, w: "baseline." },
    { k: "EXPLAIN?", t: "loans → logistic regression, read the coefficients", c: C.cyan, w: "explained," },
    { k: "ACCURACY?", t: "XGBoost + SHAP to explain it", c: C.green, w: "accuracy" },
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
                <div style={{ width: 230, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>{r.k}</div>
                <Txt size={36} font="body" style={{ whiteSpace: "normal", width: 660, lineHeight: 1.25 }}>{r.t}</Txt>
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

// SCENE 10 — QUIZ: hospital must explain → C, logistic regression + END CARD
const OPTS = [{ l: "XGBoost", c: C.cyan }, { l: "Neural network", c: C.orange }, { l: "Logistic regression", c: C.green }, { l: "KNN", c: C.violet }];
export const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s10");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "model?");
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
          <Pop x={540} y={480} at={P0 + 4}>
            <Panel w={980} h={250} color={C.orange} style={{ gap: 4 }}>
              <Txt size={46}>🏥 a hospital must explain</Txt>
              <Txt size={46}>why a patient is <span style={{ color: C.red }}>high risk</span></Txt>
            </Panel>
          </Pop>
          {OPTS.map((o, i) => (
            <Pop key={o.l} x={540} y={720 + i * 110} at={Wd + 2 + i * 4}>
              <div style={{ width: 820, height: 94, boxSizing: "border-box", borderRadius: 20, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(o.c, 0.8)}` }}>
                <div style={{ width: 58, height: 58, borderRadius: 29, background: o.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>{"ABCD"[i]}</div>
                <Txt size={42}>{o.l}</Txt>
              </div>
            </Pop>
          ))}
          <div style={{ transform: "scale(1.35)", transformOrigin: "540px 1230px", position: "absolute", inset: 0 }}>
            <PollHint at={VOTE - 2} out={FOL - 4} y={1230} />
          </div>
        </AbsoluteFill>
      ) : null}
      {frame >= FOL - 6 ? (
        <Cta FOL={FOL} FOLW={s.cueS(1, "follow")} DATAW={s.cueS(1, "more")} SIMPLE={s.cueS(1, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
          chips={[{ l: "Glass box", c: C.cyan }, { l: "Black box", c: C.green }, { l: "Coefficients", c: C.yellow }, { l: "SHAP", c: C.violet }]} />
      ) : null}
    </AbsoluteFill>
  );
};
