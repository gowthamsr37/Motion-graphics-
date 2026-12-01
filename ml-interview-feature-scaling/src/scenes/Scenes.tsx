// ML Interview (unnumbered): when do you use standardization, and when normalization?
// Running example (from the user's Medium article): predict "purchased" from age and salary.
// S1 hook (rejected → the answer) · S2 why scale (salary drowns age in KNN distance) · S3 definition + marks analogy ·
// S4 standardization (z-score, 48 → +1) · S5 normalization (min-max, 39 → 0.5) · S6 two myths (shape; outliers →
// robust scaler) · S7 which models need it (distance, gradient descent, PCA/ridge/lasso; trees don't) · S8 which one +
// fit on train only · S9 the perfect answer (save) · S10 quiz (random forest) + end card.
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

// a number line mapping raw values (top) to scaled values (bottom), with arrows that appear on their words
const MapLine: React.FC<{ c: string; top: { v: number; l: string }[]; bot: { v: number; l: string }[]; pairs: { a: number; b: number; at: number }[]; tl: string; bl: string }> = ({ c, top, bot, pairs, tl, bl }) => {
  const frame = useCurrentFrame();
  const X = (u: number) => 90 + u * 760;
  return (
    <svg width={940} height={330} viewBox="0 0 940 330">
      <text x={20} y={40} fontFamily={theme.fonts.body} fontWeight={800} fontSize={26} fill={C.dim}>{tl}</text>
      <line x1={70} y1={80} x2={870} y2={80} stroke={alpha(C.text, 0.6)} strokeWidth={4} />
      {top.map((t) => (
        <g key={t.l}>
          <line x1={X(t.v)} y1={68} x2={X(t.v)} y2={92} stroke={C.text} strokeWidth={4} />
          <text x={X(t.v)} y={124} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={C.text}>{t.l}</text>
        </g>
      ))}
      <text x={20} y={232} fontFamily={theme.fonts.body} fontWeight={800} fontSize={26} fill={c}>{bl}</text>
      <line x1={70} y1={260} x2={870} y2={260} stroke={c} strokeWidth={4} />
      {bot.map((t) => (
        <g key={t.l}>
          <line x1={X(t.v)} y1={248} x2={X(t.v)} y2={272} stroke={c} strokeWidth={4} />
          <text x={X(t.v)} y={312} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={36} fill={c}>{t.l}</text>
        </g>
      ))}
      {pairs.map((p, i) => {
        const k = ease(frame, [p.at - 4, p.at + 8], [0, 1]);
        const y = 140 + k * 90;
        return (
          <g key={i} opacity={k > 0 ? 1 : 0}>
            <line x1={X(p.a)} y1={140} x2={X(p.a) + (X(p.b) - X(p.a)) * k} y2={y} stroke={C.yellow} strokeWidth={6} strokeLinecap="round" />
            <circle cx={X(p.a)} cy={80} r={14} fill={C.yellow} />
            <circle cx={X(p.b)} cy={260} r={14 * k} fill={C.yellow} />
          </g>
        );
      })}
    </svg>
  );
};

// SCENE 1 — HOOK: interviewer card → "they're basically the same?" → REJECTED → SELECTED + the 4 parts → save
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const CH = [
    { t: "WHY SCALE", w: "scale", c: C.cyan },
    { t: "HOW EACH WORKS", w: "scale", c: C.orange },
    { t: "2 MYTHS", w: "myths", c: C.red },
    { t: "WHICH ONE, WHEN", w: "which", c: C.green },
  ];
  const ql = ease(frame, [s.cueS(0, "standardization,") - 2, s.cueS(0, "standardization,") + 6], [0, 1]);
  const qr = ease(frame, [s.cueS(0, "normalization?") - 2, s.cueS(0, "normalization?") + 6], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={520} at={0}>
          <Panel w={1000} h={380} color={C.cyan} style={{ gap: 12 }}>
            <Txt size={34} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 58, color: C.text, textAlign: "center", lineHeight: 1.15 }}>
              “When do you use<br />
              <span style={{ color: C.cyan, textShadow: glowText(C.cyan, 0.5) }}>standardization</span>, and when<br />
              <span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>normalization</span>?”
            </div>
          </Panel>
        </Pop>
        <div style={{ position: "absolute", left: 40, right: 40, top: 760, display: "flex", justifyContent: "center", gap: 24 }}>
          <div style={{ opacity: ql, transform: `scale(${0.7 + 0.3 * ql})` }}><Chip t="(x − mean) / std" c={C.cyan} size={36} /></div>
          <div style={{ opacity: qr, transform: `scale(${0.7 + 0.3 * qr})` }}><Chip t="(x − min) / (max − min)" c={C.yellow} size={36} /></div>
        </div>
        <Pop x={540} y={1000} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 46, color: "#0A1A3A", whiteSpace: "nowrap" }}>
              uh… they're basically<br />the same thing?
            </div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1010} size={110} />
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
              const at = s.cueS(2, k.w) + (i === 1 ? 8 : 0);
              const p = ease(frame, [at - 4, at + 4], [0, 1]);
              return (
                <div key={k.t} style={{ opacity: p, transform: `scale(${0.6 + 0.4 * p})`, height: 170, borderRadius: 26, background: alpha(k.c, 0.2), border: `4px solid ${k.c}`, boxShadow: `0 0 26px ${alpha(k.c, 0.4)}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, padding: "0 16px" }}>
                  <div style={{ flexShrink: 0, width: 64, height: 64, borderRadius: 32, background: k.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 36, color: C.ink }}>{i + 1}</div>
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

// SCENE 2 — WHY SCALE: age 18–60 (tiny bar) vs salary Rs 15,000–1.5 lakh (huge bar); KNN distance: 40 years vs Rs 100
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const AGE = s.cueS(1, "Age");
  const SAL = s.cueS(1, "Salary");
  const KNN = s.cueS(2, "KNN");
  const Y40 = s.cueS(2, "40");
  const R100 = s.cueS(2, "100.");
  const DR = s.cueS(2, "drowns");
  const top = 1 - ease(frame, [KNN - 8, KNN], [0, 1]);
  const a = ease(frame, [AGE, AGE + 14], [0, 1]);
  const b = ease(frame, [SAL, SAL + 22], [0, 1]);
  const g1 = ease(frame, [Y40 - 2, Y40 + 10], [0, 1]);
  const g2 = ease(frame, [R100 - 2, R100 + 14], [0, 1]);
  const shake = frame >= DR && frame < DR + 18 ? Math.sin(frame * 2.2) * 6 : 0;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="1 · WHY SCALE AT ALL?" c={C.cyan} t={<>will they <span style={{ color: C.green }}>buy</span>? from <span style={{ color: C.cyan }}>age</span> + <span style={{ color: C.orange }}>salary</span></>} />
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={660} at={AGE - 4}>
          <Panel w={1000} h={470} color={C.cyan} style={{ alignItems: "flex-start", padding: "0 40px", gap: 26 }}>
            <Txt size={44}>age</Txt>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: 60 * a, height: 50, borderRadius: 12, background: C.cyan }} />
              <Txt size={40} font="mono" color={C.cyan}>18 – 60</Txt>
            </div>
            <Txt size={44} style={{ opacity: b > 0 ? 1 : 0.2 }}>salary</Txt>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: 900 * b, height: 50, borderRadius: 12, background: C.orange, display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 18, boxSizing: "border-box", overflow: "hidden" }}>
                <span style={{ fontFamily: theme.fonts.mono, fontWeight: 800, fontSize: 32, color: C.ink, whiteSpace: "nowrap", opacity: b > 0.8 ? 1 : 0 }}>Rs 15,000 – 1.5 lakh</span>
              </div>
            </div>
          </Panel>
        </Pop>
        <Pop x={540} y={1000} at={SAL + 10}>
          <Txt size={40} font="body" color={C.dim}>numbers <span style={{ color: C.orange }}>thousands of times bigger</span></Txt>
        </Pop>
      </div>
      {frame >= KNN - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={470} at={KNN}>
            <Pill color={C.violet} size={36}>KNN measures DISTANCE</Pill>
          </Pop>
          <Pop x={540} y={760} at={KNN + 4}>
            <Panel w={1000} h={420} color={C.violet} style={{ alignItems: "flex-start", padding: "0 40px", gap: 18 }}>
              <Txt size={30} font="body" color={C.dim}>gap between two customers</Txt>
              <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: g1 > 0 ? 1 : 0.25 }}>
                <div style={{ width: 280 * g1, height: 60, borderRadius: 12, background: C.cyan }} />
                <Txt size={44}>40 years</Txt>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: g2 > 0 ? 1 : 0.25, transform: `translateX(${shake}px)` }}>
                <div style={{ width: 700 * g2, height: 60, borderRadius: 12, background: C.orange }} />
                <Txt size={44}>Rs 100</Txt>
              </div>
              <Txt size={30} font="body" color={C.dim}>the model sees: <span style={{ color: C.orange }}>100 &gt; 40</span></Txt>
            </Panel>
          </Pop>
          <Pop x={540} y={1100} at={DR - 4}>
            <Pill color={C.red} size={40} solid>SALARY DROWNS OUT AGE</Pill>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 3 — DEFINITION + ANALOGY: marks out of 10 vs out of 100 → percentages
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const PCT = s.cueS(1, "percentages.");
  const k = ease(frame, [PCT - 4, PCT + 10], [0, 1]);
  const card = (raw: string, out: string, c: string) => (
    <div style={{ width: 400, height: 260, borderRadius: 28, background: alpha(c, 0.16), border: `4px solid ${c}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 80, color: C.text, opacity: 1 - k, height: k > 0.5 ? 0 : "auto", overflow: "hidden" }}>{raw}</div>
      {k > 0.5 ? <div style={{ fontFamily: F, fontWeight: 800, fontSize: 96, color: c, textShadow: glowText(c, 0.5), transform: `scale(${0.6 + 0.4 * k})` }}>{out}</div> : null}
      <Txt size={28} font="body" color={C.dim}>{k > 0.5 ? "same scale ✓" : "different scales"}</Txt>
    </div>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="FEATURE SCALING · DEFINITION" c={C.green} t={<>put every feature on a <span style={{ color: C.green }}>similar range</span></>} />
      </Pop>
      <Pop x={540} y={480} at={s.cueS(0, "dominates") - 6}>
        <Panel w={1000} h={190} color={C.green}>
          <Txt size={38} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 920, lineHeight: 1.3 }}>so <span style={{ color: C.yellow }}>no feature dominates</span> just because of its <span style={{ color: C.green }}>units</span></Txt>
        </Panel>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, display: "flex", justifyContent: "center", gap: 40 }}>
        <Pop x={0} y={0} at={s.cueS(1, "10") - 4} anchor="left" style={{ position: "relative", transform: "none" }}>{card("8 / 10", "80%", C.cyan)}</Pop>
        <Pop x={0} y={0} at={s.cueS(1, "100.") - 4} anchor="left" style={{ position: "relative", transform: "none" }}>{card("72 / 100", "72%", C.orange)}</Pop>
      </div>
      <Pop x={540} y={1080} at={PCT + 6}>
        <Txt size={42}>now they're <span style={{ color: C.green }}>fair to compare</span></Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — STANDARDIZATION: z = (x − mean) / std → mean 0, std 1; age 48 → +1 (mean 38, std 10)
export const S4: React.FC = () => {
  const s = useScene("s4");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="2 · STANDARDIZATION" c={C.cyan} t={<>a.k.a. the <span style={{ color: C.cyan }}>z-score</span></>} />
      </Pop>
      <Pop x={540} y={500} at={s.cueS(0, "Subtract") - 6}>
        <Panel w={1000} h={260} color={C.cyan}>
          <Formula lhs="z" top="x − mean" bot="std" c={C.cyan} />
        </Panel>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, display: "flex", justifyContent: "center", gap: 30 }}>
        <Pop x={0} y={0} at={s.cueS(1, "mean") - 4} anchor="left" style={{ position: "relative", transform: "none" }}><Chip t="mean → 0" c={C.cyan} size={44} /></Pop>
        <Pop x={0} y={0} at={s.cueS(1, "standard") - 4} anchor="left" style={{ position: "relative", transform: "none" }}><Chip t="std → 1" c={C.cyan} size={44} /></Pop>
      </div>
      <Pop x={540} y={1000} at={s.cueS(2, "average") - 6}>
        <Panel w={1000} h={400} color={C.violet} style={{ gap: 0 }}>
          <MapLine c={C.cyan} tl="age · (48 − 38) / 10 = +1" bl="z-score"
            top={[{ v: 0.25, l: "28" }, { v: 0.5, l: "38" }, { v: 0.75, l: "48" }]}
            bot={[{ v: 0.25, l: "−1" }, { v: 0.5, l: "0" }, { v: 0.75, l: "+1" }]}
            pairs={[{ a: 0.5, b: 0.5, at: s.cueS(2, "38") + 4 }, { a: 0.75, b: 0.75, at: s.cueS(2, "48") }]} />
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 5 — NORMALIZATION (min-max): x' = (x − min) / (max − min); 18 → 0, 60 → 1, 39 → 0.5
export const S5: React.FC = () => {
  const s = useScene("s5");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="3 · NORMALIZATION" c={C.yellow} t={<>usually <span style={{ color: C.yellow }}>min-max scaling</span></>} />
      </Pop>
      <Pop x={540} y={500} at={s.cueS(0, "Subtract") - 6}>
        <Panel w={1000} h={260} color={C.yellow}>
          <Formula lhs="x'" top="x − min" bot="max − min" c={C.yellow} />
        </Panel>
      </Pop>
      <Pop x={540} y={700} at={s.cueS(1, "between") - 4}>
        <Pill color={C.yellow} size={40} solid>ALWAYS BETWEEN 0 AND 1</Pill>
      </Pop>
      <Pop x={540} y={980} at={s.cueS(1, "18") - 6}>
        <Panel w={1000} h={400} color={C.violet}>
          <MapLine c={C.yellow} tl="age · (39 − 18) / (60 − 18) = 0.5" bl="scaled"
            top={[{ v: 0, l: "18" }, { v: 0.5, l: "39" }, { v: 1, l: "60" }]}
            bot={[{ v: 0, l: "0" }, { v: 0.5, l: "0.5" }, { v: 1, l: "1" }]}
            pairs={[{ a: 0, b: 0, at: s.cueS(1, "18") + 2 }, { a: 1, b: 1, at: s.cueS(1, "60") + 2 }, { a: 0.5, b: 0.5, at: s.cueS(1, "39") + 2 }]} />
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 6 — TWO MYTHS: (1) shape changes → WRONG (same histogram, new axis); (2) fixes outliers → WRONG (min-max squash)
// → robust scaler (x − median) / IQR
const HIST = [2, 5, 9, 12, 10, 7, 4, 2];
const Hist: React.FC<{ c: string; lo: string; hi: string; lbl: string }> = ({ c, lo, hi, lbl }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
    <Txt size={28} font="body" color={C.dim}>{lbl}</Txt>
    <svg width={400} height={230} viewBox="0 0 400 230">
      {HIST.map((h, i) => <rect key={i} x={20 + i * 46} y={190 - h * 14} width={40} height={h * 14} rx={6} fill={c} />)}
      <line x1={10} y1={192} x2={390} y2={192} stroke={alpha(C.text, 0.6)} strokeWidth={3} />
      <text x={20} y={224} fontFamily={F} fontWeight={800} fontSize={28} fill={C.text}>{lo}</text>
      <text x={386} y={224} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={28} fill={C.text}>{hi}</text>
    </svg>
  </div>
);
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const M2 = s.sent(1).from;
  const W1 = s.cueS(0, "Wrong.");
  const W2 = s.cueS(1, "Wrong.");
  const LAKH = s.cueS(1, "lakh");
  const SQ = s.cueS(1, "squashed");
  const ROB = s.cueS(2, "robust");
  const top = 1 - ease(frame, [M2 - 8, M2], [0, 1]);
  const sq = ease(frame, [SQ - 6, SQ + 14], [0, 1]);
  const DOTS = [0.1, 0.2, 0.28, 0.35, 0.42, 0.5, 0.58, 0.66, 0.75, 0.86];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="2 MYTHS" c={C.red} t={top > 0.5 ? <>myth 1: scaling changes the <span style={{ color: C.red }}>shape</span></> : <>myth 2: scaling fixes <span style={{ color: C.red }}>outliers</span></>} />
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 440, display: "flex", justifyContent: "center", gap: 40 }}>
          <Pop x={0} y={0} at={s.cueS(0, "shape") - 4} anchor="left" style={{ position: "relative", transform: "none" }}><Hist c={C.cyan} lo="18" hi="60" lbl="before (age)" /></Pop>
          <Pop x={0} y={0} at={W1 + 8} anchor="left" style={{ position: "relative", transform: "none" }}><Hist c={C.green} lo="0" hi="1" lbl="after (scaled)" /></Pop>
        </div>
        <Stamp at={W1} text="WRONG" y={800} size={84} />
        <Pop x={540} y={990} at={s.cueS(0, "axis") - 4}>
          <Panel w={960} h={160} color={C.green}>
            <Txt size={42}>same shape · only the <span style={{ color: C.green }}>axis numbers</span> change</Txt>
          </Panel>
        </Pop>
      </div>
      {frame >= M2 - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={560} at={M2}>
            <Panel w={1000} h={340} color={C.orange} style={{ gap: 6 }}>
              <Txt size={30} font="body" color={C.dim}>salary after min-max</Txt>
              <svg width={920} height={220} viewBox="0 0 920 220">
                <line x1={40} y1={120} x2={880} y2={120} stroke={alpha(C.text, 0.6)} strokeWidth={4} />
                <text x={40} y={180} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={C.text}>0</text>
                <text x={880} y={180} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={C.text}>1</text>
                {DOTS.map((d, i) => <circle key={i} cx={40 + (d * (1 - sq) + 0.006 * i * sq) * 840} cy={120} r={14} fill={C.cyan} opacity={0.9} />)}
                <g opacity={ease(frame, [LAKH - 4, LAKH + 4], [0, 1])}>
                  <circle cx={880} cy={120} r={20} fill={C.red} />
                  <text x={880} y={70} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={32} fill={C.red}>Rs 50 lakh</text>
                </g>
                <text x={60} y={70} fontFamily={theme.fonts.body} fontWeight={800} fontSize={28} fill={C.yellow} opacity={sq}>everyone squashed near 0</text>
              </svg>
            </Panel>
          </Pop>
          <Stamp at={W2} text="WRONG" y={810} size={84} />
          <Pop x={540} y={1060} at={ROB - 6}>
            <Panel w={1000} h={300} color={C.green} style={{ gap: 14 }}>
              <Txt size={34} font="body">with outliers → <span style={{ color: C.green }}>ROBUST SCALER</span></Txt>
              <Formula lhs="x'" top="x − median" bot="IQR" c={C.green} />
            </Panel>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 7 — WHICH MODELS NEED IT: distance · gradient descent · PCA/ridge/lasso ✓ — trees ✗ (split one feature at a time)
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const G = [
    { k: "DISTANCE", m: "KNN · K-means · SVM", c: C.cyan, at: s.cueS(0, "Distance-based,") },
    { k: "GRADIENT", m: "linear · logistic · neural nets", c: C.orange, at: s.cueS(1, "Gradient") },
    { k: "ALSO", m: "PCA · ridge · lasso", c: C.violet, at: s.cueS(1, "Also") },
  ];
  const TR = s.cueS(2, "tree");
  const SPL = s.cueS(2, "split");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="4 · WHO NEEDS SCALING?" c={C.green} t={<>needs it <span style={{ color: C.green }}>✓</span> · doesn't care <span style={{ color: C.red }}>✗</span></>} />
      </Pop>
      {G.map((g, i) => (
        <Pop key={g.k} x={540} y={450 + i * 150} at={g.at - 4}>
          <Panel w={1000} h={130} color={g.c} style={{ flexDirection: "row", justifyContent: "flex-start", gap: 26, padding: "0 30px" }}>
            <div style={{ width: 220, padding: "10px 0", textAlign: "center", borderRadius: 14, background: g.c, fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>{g.k}</div>
            <Txt size={40}>{g.m}</Txt>
            <div style={{ marginLeft: "auto" }}><Txt size={54} color={C.green}>✓</Txt></div>
          </Panel>
        </Pop>
      ))}
      <Pop x={540} y={1010} at={TR - 4}>
        <Panel w={1000} h={300} color={C.red} style={{ flexDirection: "row", gap: 30, padding: "0 30px" }}>
          <svg width={330} height={250} viewBox="0 0 330 250">
            <rect x={85} y={10} width={160} height={60} rx={14} fill={alpha(C.green, 0.25)} stroke={C.green} strokeWidth={4} />
            <text x={165} y={50} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={28} fill={C.text}>age &gt; 30?</text>
            <g opacity={ease(frame, [SPL - 4, SPL + 8], [0, 1])}>
              <path d="M130 70 L70 150 M200 70 L260 150" stroke={C.text} strokeWidth={4} />
              <rect x={10} y={150} width={120} height={56} rx={12} fill={alpha(C.cyan, 0.3)} stroke={C.cyan} strokeWidth={3} />
              <rect x={200} y={150} width={120} height={56} rx={12} fill={alpha(C.orange, 0.3)} stroke={C.orange} strokeWidth={3} />
              <text x={70} y={187} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill={C.text}>yes</text>
              <text x={260} y={187} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill={C.text}>no</text>
              <text x={165} y={240} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={22} fill={C.dim}>age 30 = z 30 = same split</text>
            </g>
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Txt size={44}>TREES</Txt><Txt size={50} color={C.red}>✗</Txt></div>
            <Txt size={32} font="body">random forest · XGBoost</Txt>
            <Txt size={30} font="body" color={C.yellow}>split one feature at a time</Txt>
          </div>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — WHICH ONE: standardization = default · normalization = fixed 0–1 (pixels, neural nets, no big outliers) ·
// the rule: fit on train only (test leaks in otherwise)
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const FIT = s.cueS(2, "fit");
  const LEAK = s.cueS(2, "leaks");
  const card = (k: string, c: string, tag: string, lines: string[]) => (
    <Panel w={1000} h={230} color={c} style={{ alignItems: "flex-start", padding: "0 36px", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Txt size={46} color={c}>{k}</Txt>
        <div style={{ padding: "6px 18px", borderRadius: 999, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, color: C.ink, letterSpacing: "0.1em" }}>{tag}</div>
      </div>
      {lines.map((l) => <Txt key={l} size={34} font="body">{l}</Txt>)}
    </Panel>
  );
  const leak = ease(frame, [LEAK - 4, LEAK + 10], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="5 · SO, WHICH ONE?" c={C.yellow} t={<>the <span style={{ color: C.yellow }}>decision</span></>} />
      </Pop>
      <Pop x={540} y={490} at={s.cueS(0, "Standardization") - 4}>{card("STANDARDIZATION", C.cyan, "SAFE DEFAULT", ["regression · SVM · PCA", "mean 0 · std 1"])}</Pop>
      <Pop x={540} y={750} at={s.cueS(1, "Normalization,") - 4}>{card("NORMALIZATION", C.yellow, "FIXED 0 – 1", ["image pixels · neural networks", "only with no big outliers"])}</Pop>
      <Pop x={540} y={1030} at={FIT - 6}>
        <Panel w={1000} h={260} color={C.red} style={{ gap: 14 }}>
          <Txt size={30} font="body" color={C.dim}>THE ONE RULE</Txt>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Chip t="fit on TRAIN" c={C.green} size={40} />
            <Txt size={44}>→</Txt>
            <Chip t="transform TEST" c={C.cyan} size={40} />
          </div>
          <div style={{ opacity: leak, transform: `scale(${0.7 + 0.3 * leak})` }}><Txt size={32} color={C.red}>fit on all data = test data leaks in ✗</Txt></div>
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
    { k: "STANDARD", t: "mean 0, std 1 → my default", c: C.cyan, w: "Standardization" },
    { k: "MIN-MAX", t: "squeezes into 0 to 1, sensitive to outliers", c: C.yellow, w: "Normalization" },
    { k: "ROBUST", t: "outliers → median & IQR", c: C.green, w: "robust" },
    { k: "TREES", t: "don't need scaling · fit on train only", c: C.red, w: "Trees" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={680} at={s.sent(0).from + 8}>
        <Panel w={1000} h={640} color={C.cyan} style={{ gap: 6 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "18px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 210, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>{r.k}</div>
                <Txt size={34} font="body" style={{ whiteSpace: "normal", width: 680, lineHeight: 1.25 }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1100} at={s.cueS(2, "selected.") - 4}>
        <Pill color={C.green} size={36} solid>THE ANSWER THAT GETS YOU SELECTED ✓</Pill>
      </Pop>
      <Pop x={540} y={1200} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 10 — QUIZ: which model will NOT improve after scaling? (C, random forest) + END CARD
const OPTS = [{ l: "KNN", c: C.cyan }, { l: "Logistic regression", c: C.orange }, { l: "Random forest", c: C.green }, { l: "Neural network", c: C.violet }];
export const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s10");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "scaling?");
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
              <Txt size={50}>which model will <span style={{ color: C.red }}>NOT</span></Txt>
              <Txt size={50}>improve after <span style={{ color: C.orange }}>scaling</span>?</Txt>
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
          chips={[{ l: "Standardize", c: C.cyan }, { l: "Min-max", c: C.yellow }, { l: "Robust", c: C.green }, { l: "Trees: none", c: C.red }]} />
      ) : null}
    </AbsoluteFill>
  );
};
