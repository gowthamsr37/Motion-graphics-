// ML Interview (unnumbered): regression metrics (MAE, MSE, RMSE, R², adjusted R²).
// Running example: predicting 4 students' exam marks (out of 100) from study hours.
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
const STU = [
  { n: "Asha", h: 3, a: 60, p: 58 },
  { n: "Rahul", h: 6, a: 80, p: 84 },
  { n: "Priya", h: 2, a: 50, p: 47 },
  { n: "Kiran", h: 8, a: 90, p: 79 },
];
const ERR = STU.map((x) => x.a - x.p); // 2, −4, 3, 11
const fmt = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
const BigNum: React.FC<{ label: string; v: string; c: string; unit?: string }> = ({ label, v, c, unit }) => (
  <div style={{ display: "flex", alignItems: "baseline", gap: 20, fontFamily: F, fontWeight: 800, whiteSpace: "nowrap" }}>
    <span style={{ fontSize: 60, color: C.text }}>{label} =</span>
    <span style={{ fontSize: 100, color: c, textShadow: glowText(c, 0.6) }}>{v}</span>
    {unit ? <span style={{ fontSize: 44, color: C.dim }}>{unit}</span> : null}
  </div>
);
// the marks table: name · actual · predicted · error · optional extra column (|e| or e²)
const Table: React.FC<{ showA?: number; showP?: number; showE?: number; extra?: { h: string; v: (i: number) => string; at: number; c: string; hi?: number }; dimP?: boolean }> = ({ showA = 0, showP = 0, showE = 0, extra, dimP }) => {
  const frame = useCurrentFrame();
  const col = (w: number, t: React.ReactNode, c: string, op = 1) => <div style={{ width: w, textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 44, color: c, opacity: op }}>{t}</div>;
  const head = (w: number, t: string, op = 1) => <div style={{ width: w, textAlign: "center", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, color: C.dim, opacity: op, letterSpacing: "0.06em" }}>{t}</div>;
  const oa = ease(frame, [showA - 2, showA + 6], [0, 1]);
  const op = ease(frame, [showP - 2, showP + 6], [0, 1]) * (dimP ? 0.5 : 1);
  const oe = ease(frame, [showE - 2, showE + 6], [0, 1]);
  const ox = extra ? ease(frame, [extra.at - 2, extra.at + 6], [0, 1]) : 0;
  return (
    <div style={{ width: 1000, padding: "20px 0", borderRadius: 28, background: "rgba(14,24,64,0.88)", border: `3px solid ${alpha(C.cyan, 0.5)}`, display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
      <div style={{ display: "flex" }}>{head(200, "STUDENT")}{head(170, "ACTUAL", oa)}{head(190, "PREDICTED", op)}{head(170, "ERROR", oe)}{extra ? head(200, extra.h, ox) : <div style={{ width: 200 }} />}</div>
      {STU.map((x, i) => {
        const hot = extra && extra.hi === i && frame >= extra.at;
        return (
          <div key={x.n} style={{ display: "flex", alignItems: "center", height: 74, borderRadius: 16, background: hot ? alpha(C.red, 0.2) : "transparent", border: `3px solid ${hot ? C.red : "transparent"}` }}>
            <div style={{ width: 200, paddingLeft: 26, boxSizing: "border-box", fontFamily: F, fontWeight: 800, fontSize: 40, color: C.text }}>{x.n}</div>
            {col(170, x.a, C.text, oa)}
            {col(190, x.p, C.cyan, op)}
            {col(170, fmt(ERR[i]), ERR[i] < 0 ? C.orange : C.yellow, ease(frame, [showE - 2 + i * 4, showE + 6 + i * 4], [0, 1]))}
            {extra ? col(200, extra.v(i), extra.c, ease(frame, [extra.at - 2 + i * 5, extra.at + 6 + i * 5], [0, 1])) : <div style={{ width: 200 }} />}
          </div>
        );
      })}
    </div>
  );
};

// SCENE 1 — HOOK: interviewer card → "R². Higher is better! 😎" → REJECTED → SELECTED + 4 parts → save
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const CH = [
    { t: "MAE", w: "MAE,", c: C.cyan },
    { t: "MSE + RMSE", w: "RMSE,", c: C.orange },
    { t: "R² + ADJUSTED R²", w: "R²,", c: C.green },
    { t: "WHICH ONE, WHEN", w: "which.", c: C.violet },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={500} at={0}>
          <Panel w={1000} h={320} color={C.cyan} style={{ gap: 12 }}>
            <Txt size={34} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 66, color: C.text, textAlign: "center", lineHeight: 1.15 }}>
              “How do you <span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>evaluate</span> a<br /><span style={{ color: C.cyan, textShadow: glowText(C.cyan, 0.5) }}>regression model</span>?”
            </div>
          </Panel>
        </Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", gap: 18 }}>
          {["MAE", "MSE", "RMSE", "R²", "adj R²"].map((t, i) => <Side key={t} at={6 + i * 4}><Chip t={t} c={[C.cyan, C.orange, C.orange, C.green, C.violet][i]} size={34} /></Side>)}
        </div>
        <Pop x={540} y={1030} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 50, color: "#0A1A3A", whiteSpace: "nowrap" }}>
              R². Higher is<br />better! 😎
            </div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1040} size={110} />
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
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 38, color: C.text, lineHeight: 1.1 }}>{k.t}</div>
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

// SCENE 2 — THE EXAMPLE: 4 students, actual → predicted → errors
export const S2: React.FC = () => {
  const s = useScene("s2");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE EXAMPLE" c={C.cyan} t={<>predict <span style={{ color: C.cyan }}>exam marks</span> 📚</>} />
      </Pop>
      <Pop x={540} y={660} at={4}>
        <Table showA={s.cueS(1, "Actual")} showP={s.cueS(1, "Predicted:")} showE={s.cueS(2, "errors")} />
      </Pop>
      <Pop x={540} y={1040} at={s.cueS(2, "errors") + 8}>
        <Txt size={38} font="body">error = actual − predicted</Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — MAE: |error| column → 2 + 4 + 3 + 11 = 20 → ÷ 4 = 5 → "off by 5 marks"
export const S3: React.FC = () => {
  const s = useScene("s3");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="1 · MAE" c={C.cyan} t={<><span style={{ color: C.cyan }}>M</span>ean <span style={{ color: C.cyan }}>A</span>bsolute <span style={{ color: C.cyan }}>E</span>rror</>} />
      </Pop>
      <Pop x={540} y={600} at={2}>
        <Table showA={-10} showP={-10} showE={-10} dimP extra={{ h: "|ERROR|", v: (i) => `${Math.abs(ERR[i])}`, at: s.cueS(0, "Drop"), c: C.cyan }} />
      </Pop>
      <Pop x={540} y={930} at={s.sent(1).from - 2}>
        <Txt size={50}>(2 + 4 + 3 + 11) ÷ 4 = <span style={{ color: C.cyan }}>20 ÷ 4</span></Txt>
      </Pop>
      <Pop x={540} y={1060} at={s.cueS(1, "5.") - 4}>
        <BigNum label="MAE" v="5" c={C.cyan} unit="marks" />
      </Pop>
      <Pop x={540} y={1180} at={s.cueS(2, "off") - 4}>
        <Pill color={C.cyan} size={34}>on average, off by 5 marks</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — MSE: e² column with bars (121 dominates) → ÷ 4 = 37.5 → unit is marks²
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s4");
  const SQ = s.sent(1).from - 6;
  const PUN = s.cueS(2, "punishes");
  const UNIT = s.cueS(2, "unit");
  const sq = ERR.map((e) => e * e);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="2 · MSE" c={C.orange} t={<><span style={{ color: C.orange }}>M</span>ean <span style={{ color: C.orange }}>S</span>quared <span style={{ color: C.orange }}>E</span>rror</>} />
      </Pop>
      <Pop x={540} y={600} at={2}>
        <Table showA={-10} showP={-10} showE={-10} dimP extra={{ h: "ERROR²", v: (i) => `${sq[i]}`, at: SQ, c: C.orange, hi: PUN > 0 ? 3 : undefined }} />
      </Pop>
      <Pop x={540} y={950} at={SQ + 12}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 130 }}>
          {sq.map((v, i) => {
            const p = ease(frame, [SQ + 12 + i * 5, SQ + 26 + i * 5], [0, 1]);
            const hot = i === 3 && frame >= PUN - 2;
            return <div key={i} style={{ width: 150, height: Math.max(8, (v / 121) * 120 * p), borderRadius: 10, background: hot ? C.red : C.orange, boxShadow: hot ? `0 0 26px ${C.red}` : undefined }} />;
          })}
          <div style={{ marginLeft: 20, alignSelf: "center", fontFamily: F, fontWeight: 800, fontSize: 44, color: C.text, opacity: ease(frame, [s.cueS(1, "37.5.") - 4, s.cueS(1, "37.5.") + 4], [0, 1]) }}>150 ÷ 4 = <span style={{ color: C.orange }}>37.5</span></div>
        </div>
      </Pop>
      <Pop x={540} y={1100} at={PUN - 2} out={UNIT - 4}>
        <Pill color={C.red} size={34} solid>one big miss = 81% of the total</Pill>
      </Pop>
      <Pop x={540} y={1100} at={UNIT - 2}>
        <Pill color={C.orange} size={34}>unit: marks² 🤔 means nothing</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 5 — RMSE: √37.5 ≈ 6.1 marks; MAE 5 vs RMSE 6.1 bars, the gap = big misses
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const CMP = s.cueS(1, "notice:");
  const GAP = s.cueS(1, "gap");
  const p = ease(frame, [CMP - 2, CMP + 16], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="3 · RMSE" c={C.orange} t={<><span style={{ color: C.orange }}>R</span>oot of the MSE</>} />
      </Pop>
      <Pop x={540} y={480} at={s.cueS(0, "root") - 4}>
        <Txt size={64}>√37.5 ≈ <span style={{ color: C.orange }}>6.1</span></Txt>
      </Pop>
      <Pop x={540} y={620} at={s.cueS(0, "6.1") + 4}>
        <BigNum label="RMSE" v="6.1" c={C.orange} unit="marks" />
      </Pop>
      <Pop x={540} y={930} at={CMP - 4}>
        <Panel w={1000} h={300} color={C.violet} style={{ alignItems: "flex-start", padding: "0 40px", gap: 22 }}>
          {[{ l: "MAE", v: 5, c: C.cyan }, { l: "RMSE", v: 6.1, c: C.orange }].map((b) => (
            <div key={b.l} style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: 150, fontFamily: F, fontWeight: 800, fontSize: 44, color: b.c }}>{b.l}</div>
              <div style={{ width: (b.v / 6.1) * 620 * p, height: 64, borderRadius: 14, background: b.c }} />
              <Txt size={44}>{b.v}</Txt>
            </div>
          ))}
        </Panel>
      </Pop>
      <Pop x={540} y={1150} at={GAP - 4}>
        <Pill color={C.red} size={36} solid>RMSE ≫ MAE → SOME BIG MISSES</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 6 — R²: lazy guess (everyone gets 70) vs our model; 1 − 150 / 1,000 = 0.85 → 85% explained
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const L = s.cueS(0, "lazy");
  const OUR = s.sent(1).from;
  const R = s.sent(2).from;
  const meter = ease(frame, [s.cueS(2, "0.85.") - 2, s.cueS(2, "0.85.") + 20], [0, 0.85]);
  const plot = (lazy: boolean, at: number) => {
    const Y = (m: number) => 230 - (m - 40) * 3.6;
    return (
      <svg width={430} height={250} viewBox="0 0 430 250">
        <line x1={20} y1={235} x2={420} y2={235} stroke={alpha(C.text, 0.4)} strokeWidth={3} />
        {lazy ? <line x1={30} y1={Y(70)} x2={410} y2={Y(70)} stroke={C.violet} strokeWidth={6} strokeDasharray="12 8" /> : null}
        {STU.map((x, i) => {
          const cx = 70 + i * 95; const pr = lazy ? 70 : x.p;
          return (
            <g key={i} opacity={ease(frame, [at + i * 3, at + i * 3 + 6], [0, 1])}>
              <line x1={cx} y1={Y(x.a)} x2={cx} y2={Y(pr)} stroke={C.red} strokeWidth={5} />
              <circle cx={cx} cy={Y(pr)} r={10} fill={lazy ? C.violet : C.cyan} />
              <circle cx={cx} cy={Y(x.a)} r={12} fill={C.text} />
            </g>
          );
        })}
      </svg>
    );
  };
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="4 · R²" c={C.green} t={<>you vs a <span style={{ color: C.violet }}>lazy guess</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 30 }}>
        <Side at={L - 4}>
          <Panel w={480} h={400} color={C.violet} style={{ gap: 6 }}>
            <Txt size={32}>lazy: everyone gets 70</Txt>
            {plot(true, L)}
            <div style={{ opacity: ease(frame, [s.cueS(1, "1,000.") - 4, s.cueS(1, "1,000.") + 4], [0, 1]) }}><Txt size={36} color={C.violet}>squared errors: 1,000</Txt></div>
          </Panel>
        </Side>
        <Side at={OUR - 4}>
          <Panel w={480} h={400} color={C.cyan} style={{ gap: 6 }}>
            <Txt size={32}>our model</Txt>
            {plot(false, OUR)}
            <Txt size={36} color={C.cyan}>squared errors: 150</Txt>
          </Panel>
        </Side>
      </div>
      <Pop x={540} y={900} at={R - 4}>
        <Txt size={58}>R² = 1 − <span style={{ color: C.cyan }}>150</span> / <span style={{ color: C.violet }}>1,000</span> = <span style={{ color: C.green }}>0.85</span></Txt>
      </Pop>
      <Pop x={540} y={1060} at={s.cueS(2, "0.85.") - 2}>
        <div style={{ width: 900, display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ height: 56, borderRadius: 28, background: alpha(C.text, 0.12), overflow: "hidden" }}><div style={{ width: `${meter * 100}%`, height: "100%", background: C.green }} /></div>
          <Txt size={38} style={{ textAlign: "center" }}>study hours explain <span style={{ color: C.green }}>{Math.round(meter * 100)}%</span> of the marks</Txt>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 7 — THE R² TRAP: + shoe size 👟 → R² 0.85 → 0.86 ↑ (FOOLED) · adjusted R² 0.84 → 0.83 ↓ (caught)
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const SH = s.cueS(1, "shoe");
  const UP = s.cueS(1, "0.86.");
  const ADJ = s.sent(2).from;
  const DR = s.cueS(2, "0.83,");
  const row = (label: string, r2: string, adj: string, at: number, hiR?: boolean, hiA?: boolean) => (
    <div style={{ display: "flex", alignItems: "center", height: 110, opacity: ease(frame, [at - 2, at + 6], [0, 1]) }}>
      <div style={{ width: 380, fontFamily: F, fontWeight: 800, fontSize: 40, color: C.text }}>{label}</div>
      <div style={{ width: 280, textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 54, color: hiR ? C.red : C.text }}>{r2}</div>
      <div style={{ width: 280, textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 54, color: hiA ? C.green : C.text, opacity: ease(frame, [ADJ - 2, ADJ + 6], [0, 1]) }}>{adj}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE R² TRAP" c={C.red} t={<>why “higher is better” <span style={{ color: C.red }}>fails</span></>} />
      </Pop>
      <Pop x={540} y={620} at={SH - 6}>
        <Panel w={1000} h={420} color={C.yellow} style={{ gap: 0 }}>
          <div style={{ display: "flex", height: 60 }}>
            <div style={{ width: 380 }} />
            <div style={{ width: 280, textAlign: "center", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 30, color: C.dim }}>R²</div>
            <div style={{ width: 280, textAlign: "center", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 30, color: C.dim, opacity: ease(frame, [ADJ - 2, ADJ + 6], [0, 1]) }}>ADJUSTED R²</div>
          </div>
          {row("📚 study hours", "0.85", "0.84", SH - 6)}
          {row("+ 👟 shoe size", frame >= UP - 4 ? "0.86 ↑" : "?", frame >= DR - 4 ? "0.83 ↓" : "…", SH + 4, frame >= UP - 4, frame >= DR - 4)}
        </Panel>
      </Pop>
      <Stamp at={UP + 6} text="FOOLED" x={660} y={900} size={70} />
      <Pop x={540} y={1060} at={DR + 4}>
        <Pill color={C.green} size={38} solid>ADJUSTED R² CATCHES THE CHEAT ✓</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — WHICH ONE: 4 cards on their words
export const S8: React.FC = () => {
  const s = useScene("s8");
  const CARDS = [
    { k: "MAE", d: "every error counts the same · easy to explain", c: C.cyan, at: s.cueS(0, "MAE,") },
    { k: "RMSE", d: "big errors are costly (topper told they'll fail)", c: C.orange, at: s.cueS(1, "RMSE,") },
    { k: "R²", d: "how much of the variation you explain", c: C.green, at: s.sent(2).from },
    { k: "ADJ R²", d: "compare models with different features", c: C.violet, at: s.cueS(2, "adjusted") },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="SO, WHICH ONE?" c={C.yellow} t={<>the <span style={{ color: C.yellow }}>cheat sheet</span></>} />
      </Pop>
      {CARDS.map((c, i) => (
        <Pop key={c.k} x={540} y={450 + i * 175} at={c.at - 4}>
          <Panel w={1000} h={155} color={c.c} style={{ flexDirection: "row", justifyContent: "flex-start", gap: 26, padding: "0 30px" }}>
            <div style={{ width: 210, padding: "10px 0", textAlign: "center", borderRadius: 14, background: c.c, fontFamily: F, fontWeight: 800, fontSize: 40, color: C.ink }}>{c.k}</div>
            <Txt size={33} font="body" style={{ whiteSpace: "normal", width: 680, lineHeight: 1.25 }}>{c.d}</Txt>
          </Panel>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

// SCENE 9 — THE PERFECT ANSWER (save)
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const R = [
    { k: "MAE", t: "easy number, robust to outliers", c: C.cyan, w: "MAE" },
    { k: "RMSE", t: "when big errors matter more", c: C.orange, w: "RMSE" },
    { k: "R²", t: "explained variation, never alone", c: C.green, w: "R²" },
    { k: "ADJ R²", t: "to compare models", c: C.violet, w: "adjusted" },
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
                <div style={{ width: 200, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>{r.k}</div>
                <Txt size={36} font="body" style={{ whiteSpace: "normal", width: 700, lineHeight: 1.25 }}>{r.t}</Txt>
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

// SCENE 10 — QUIZ: RMSE ≫ MAE → B, some big errors + END CARD
const OPTS = [{ l: "The model is perfect", c: C.cyan }, { l: "Some big errors (outliers)", c: C.orange }, { l: "R² is negative", c: C.green }, { l: "The data is too small", c: C.violet }];
export const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s10");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "you?");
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
              <Txt size={52}><span style={{ color: C.orange }}>RMSE</span> ≫ <span style={{ color: C.cyan }}>MAE</span></Txt>
              <Txt size={46}>what does it tell you?</Txt>
            </Panel>
          </Pop>
          {OPTS.map((o, i) => (
            <Pop key={o.l} x={540} y={720 + i * 110} at={Wd + 2 + i * 4}>
              <div style={{ width: 860, height: 94, boxSizing: "border-box", borderRadius: 20, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(o.c, 0.8)}` }}>
                <div style={{ width: 58, height: 58, borderRadius: 29, background: o.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>{"ABCD"[i]}</div>
                <Txt size={40}>{o.l}</Txt>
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
          chips={[{ l: "MAE", c: C.cyan }, { l: "RMSE", c: C.orange }, { l: "R²", c: C.green }, { l: "Adj R²", c: C.violet }]} />
      ) : null}
    </AbsoluteFill>
  );
};
