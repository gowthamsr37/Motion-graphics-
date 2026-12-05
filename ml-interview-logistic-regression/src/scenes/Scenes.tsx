// ML Interview (unnumbered): why is logistic regression called regression? Running example: pass/fail from study hours,
// score = −4 + 1 × hours → sigmoid → probability → threshold 0.5.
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
const sig = (z: number) => 1 / (1 + Math.exp(-z));
const FAILS = [1, 2, 3, 4];
const PASSES = [5, 6, 7, 8];
const X = (h: number) => 90 + h * 78;
const Y = (p: number) => 500 - p * 300;
// the shared plot: hours 0–10 on x, 0 / 1 on y; children draw lines / curves on top
const Plot: React.FC<{ at: number; children?: React.ReactNode; labels?: number }> = ({ at, children, labels = 1e9 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={940} height={600} viewBox="0 0 940 600">
      <line x1={X(0)} y1={Y(0)} x2={X(10.5)} y2={Y(0)} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(1.45)} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
      <line x1={X(0)} y1={Y(1)} x2={X(10.5)} y2={Y(1)} stroke={alpha(C.text, 0.18)} strokeWidth={2} strokeDasharray="8 8" />
      {[0, 2, 4, 6, 8, 10].map((h) => <text key={h} x={X(h)} y={Y(0) + 34} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill={C.dim}>{h}</text>)}
      <text x={X(10.5)} y={Y(0) + 72} textAnchor="end" fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.dim}>study hours →</text>
      <text x={X(0) - 14} y={Y(0) + 8} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={26} fill={C.text}>0</text>
      <text x={X(0) - 14} y={Y(1) + 8} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={26} fill={C.text}>1</text>
      <g opacity={ease(frame, [labels - 4, labels + 6], [0, 1])}>
        <text x={X(0) + 16} y={Y(0) - 18} fontFamily={theme.fonts.body} fontWeight={800} fontSize={26} fill={C.red}>fail = 0</text>
        <text x={X(0) + 16} y={Y(1) - 18} fontFamily={theme.fonts.body} fontWeight={800} fontSize={26} fill={C.green}>pass = 1</text>
      </g>
      {[...FAILS.map((h) => ({ h, p: 0, c: C.red })), ...PASSES.map((h) => ({ h, p: 1, c: C.green }))].map((d, i) => (
        <circle key={i} cx={X(d.h)} cy={Y(d.p)} r={14} fill={d.c} opacity={ease(frame, [at + i * 3, at + i * 3 + 6], [0, 1])} />
      ))}
      {children}
    </svg>
  );
};
const drawPath = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

// SCENE 1 — HOOK: interviewer "it does classification… why 'regression'?" → "just a confusing name 😅" → REJECTED → SELECTED
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const CH = [
    { t: "WHAT IT PREDICTS", w: "predicts,", c: C.cyan },
    { t: "THE SIGMOID", w: "sigmoid,", c: C.green },
    { t: "THE THRESHOLD", w: "threshold,", c: C.yellow },
    { t: "WHY NOT LINEAR", w: "linear", c: C.red },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={560} at={0}>
          <Panel w={1000} h={460} color={C.cyan} style={{ gap: 14 }}>
            <Txt size={32} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <Txt size={50}>logistic <span style={{ color: C.yellow }}>regression</span></Txt>
              <Txt size={50}>=</Txt>
              <div style={{ padding: "8px 20px", borderRadius: 16, background: alpha(C.green, 0.2), border: `3px solid ${C.green}` }}><Txt size={40} color={C.green}>classification ✓</Txt></div>
            </div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: C.text, textAlign: "center", lineHeight: 1.15 }}>“So why is it called<br /><span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>regression</span>? 🤔”</div>
          </Panel>
        </Pop>
        <Pop x={540} y={1010} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 50, color: "#0A1A3A", whiteSpace: "nowrap" }}>uh… it's just a<br />confusing name 😅</div>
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

// SCENE 2 — THE TRUTH: it predicts a NUMBER (0.88, regression) → threshold → a class (PASS, classification)
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const N = s.cueS(0, "number:");
  const R = s.cueS(1, "regression.");
  const Yn = s.cueS(1, "yes");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE TRUTH" c={C.cyan} t={<>it predicts a <span style={{ color: C.cyan }}>number</span>, not a class</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 460, display: "flex", justifyContent: "center", alignItems: "center", gap: 26 }}>
        <Side at={N - 4}>
          <Panel w={420} h={420} color={C.cyan} style={{ gap: 10 }}>
            <Txt size={30} font="body" color={C.dim}>probability</Txt>
            <Txt size={140} color={C.cyan} glow>0.88</Txt>
            <div style={{ opacity: ease(frame, [R - 4, R + 6], [0, 1]), padding: "8px 20px", borderRadius: 999, background: C.cyan, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>REGRESSION</div>
          </Panel>
        </Side>
        <Side at={Yn - 8}><Txt size={70} color={C.yellow}>→</Txt></Side>
        <Side at={Yn - 4}>
          <Panel w={420} h={420} color={C.green} style={{ gap: 10 }}>
            <Txt size={30} font="body" color={C.dim}>threshold 0.5</Txt>
            <Txt size={110} color={C.green} glow>PASS</Txt>
            <div style={{ padding: "8px 20px", borderRadius: 999, background: C.green, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>CLASSIFICATION</div>
          </Panel>
        </Side>
      </div>
      <Pop x={540} y={1060} at={s.cueS(1, "separate") - 4}>
        <Txt size={38} font="body">the class is a <span style={{ color: C.yellow }}>separate last step</span></Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — THE EXAMPLE: pass/fail vs study hours (fail = 0, pass = 1)
export const S3: React.FC = () => {
  const s = useScene("s3");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE EXAMPLE" c={C.yellow} t={<>will a student <span style={{ color: C.green }}>pass</span>? 📚</>} />
      </Pop>
      <Pop x={540} y={720} at={4}>
        <Panel w={1000} h={660} color={C.yellow}><Plot at={s.cueS(0, "passes") - 4} labels={s.sent(1).from} /></Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — WHY NOT LINEAR: a straight line overshoots → 1.4 at 10 hours = "140%?!" → NONSENSE
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s4");
  const L = s.sent(0).from + 10;
  const P = s.cueS(1, "1.4.");
  const lin = (h: number) => -0.3 + 0.17 * h;
  const d = ease(frame, [L, L + 30], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHY NOT LINEAR REGRESSION?" c={C.red} t={<>a straight line <span style={{ color: C.red }}>never stops</span></>} />
      </Pop>
      <Pop x={540} y={720} at={2}>
        <Panel w={1000} h={660} color={C.red}>
          <Plot at={-100} labels={-100}>
            <path d={drawPath([[X(0), Y(lin(0))], [X(10 * d), Y(lin(10 * d))]])} stroke={C.orange} strokeWidth={7} fill="none" strokeLinecap="round" />
            <g opacity={ease(frame, [P - 4, P + 6], [0, 1])}>
              <circle cx={X(10)} cy={Y(lin(10))} r={18} fill={C.red} />
              <text x={X(10) - 26} y={Y(lin(10)) + 10} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={40} fill={C.red}>1.4 = 140%?!</text>
            </g>
          </Plot>
        </Panel>
      </Pop>
      <Stamp at={s.cueS(1, "Nonsense.") - 2} text="NONSENSE" y={1120} size={96} />
    </AbsoluteFill>
  );
};

// SCENE 5 — STEP 1: the linear score = −4 + 1 × hours; 2 h → −2, 6 h → +2; any number (−∞ … +∞)
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const E = s.cueS(0, "score:");
  const A = s.sent(1).from, B = s.cueS(1, "6");
  const NX = (z: number) => 540 + z * 90;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 1 · THE LINEAR SCORE" c={C.cyan} t={<>exactly like <span style={{ color: C.cyan }}>linear regression</span></>} />
      </Pop>
      <Pop x={540} y={470} at={E - 4}>
        <Panel w={1000} h={200} color={C.cyan}><Txt size={74}>score = <span style={{ color: C.red }}>−4</span> + <span style={{ color: C.green }}>1</span> × hours</Txt></Panel>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", gap: 30 }}>
        <Side at={A - 4}><Panel w={460} h={200} color={C.red} style={{ gap: 6 }}><Txt size={34} font="body" color={C.dim}>📚 2 hours</Txt><Txt size={64} color={C.red}>−4 + 2 = −2</Txt></Panel></Side>
        <Side at={B - 4}><Panel w={460} h={200} color={C.green} style={{ gap: 6 }}><Txt size={34} font="body" color={C.dim}>📚 6 hours</Txt><Txt size={64} color={C.green}>−4 + 6 = +2</Txt></Panel></Side>
      </div>
      <Pop x={540} y={1060} at={s.cueS(1, "any") - 4}>
        <svg width={1000} height={160} viewBox="0 0 1000 160">
          <line x1={40} y1={80} x2={960} y2={80} stroke={C.text} strokeWidth={5} />
          <path d="M56 64 L36 80 L56 96 M944 64 L964 80 L944 96" stroke={C.text} strokeWidth={5} fill="none" />
          <text x={40} y={135} fontFamily={F} fontWeight={800} fontSize={30} fill={C.dim}>−∞</text>
          <text x={960} y={135} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={30} fill={C.dim}>+∞</text>
          {[{ z: -2, c: C.red }, { z: 0, c: C.dim }, { z: 2, c: C.green }].map((m) => <g key={m.z}><circle cx={NX(m.z)} cy={80} r={14} fill={m.c} /><text x={NX(m.z)} y={45} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={m.c}>{m.z > 0 ? `+${m.z}` : m.z}</text></g>)}
          <text x={500} y={150} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={26} fill={C.yellow} opacity={ease(frame, [s.cueS(1, "any"), s.cueS(1, "any") + 8], [0, 1])}>the score can be any number</text>
        </svg>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 6 — STEP 2: the sigmoid FORMULA first (σ(z) = 1 / (1 + e^−z), e ≈ 2.718), worked for −2 → 0.12 and +2 → 0.88,
// then the S-curve with both points
const Ez: React.FC<{ z: React.ReactNode; c?: string }> = ({ z, c = C.text }) => (
  <span>e<sup style={{ fontSize: "0.55em", color: c, marginLeft: 2 }}>{z}</sup></span>
);
const Frac: React.FC<{ top: React.ReactNode; bot: React.ReactNode; size?: number }> = ({ top, bot, size = 60 }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", fontSize: size }}>
    <span style={{ padding: "0 14px" }}>{top}</span>
    <span style={{ alignSelf: "stretch", height: 6, borderRadius: 3, background: C.text, margin: "4px 0" }} />
    <span style={{ padding: "0 14px" }}>{bot}</span>
  </span>
);
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const P = s.sent(3).from;
  const ph = 1 - ease(frame, [P - 8, P], [0, 1]);
  const D = P + 6;
  const d = ease(frame, [D, D + 36], [0, 1]);
  const curve = Array.from({ length: 101 }, (_, i) => i / 10).filter((h) => h <= 10 * d).map((h) => [X(h), Y(sig(h - 4))] as [number, number]);
  const line = (at: number) => { const p = ease(frame, [at - 2, at + 8], [0, 1]); return { opacity: p, transform: `translateY(${(1 - p) * 14}px)` }; };
  const mark = (h: number, c: string, t: string, at: number) => (
    <g opacity={ease(frame, [at - 4, at + 6], [0, 1])}>
      <line x1={X(h)} y1={Y(0)} x2={X(h)} y2={Y(sig(h - 4))} stroke={c} strokeWidth={4} strokeDasharray="8 6" />
      <line x1={X(0)} y1={Y(sig(h - 4))} x2={X(h)} y2={Y(sig(h - 4))} stroke={c} strokeWidth={4} strokeDasharray="8 6" />
      <circle cx={X(h)} cy={Y(sig(h - 4))} r={16} fill={c} />
      <text x={X(h) + 24} y={Y(sig(h - 4)) + (h < 4 ? -14 : 40)} fontFamily={F} fontWeight={800} fontSize={36} fill={c}>{t}</text>
    </g>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 2 · THE SIGMOID" c={C.green} t={ph > 0.5 ? <>the <span style={{ color: C.green }}>formula</span></> : <>squash the score into <span style={{ color: C.green }}>0 … 1</span></>} />
      </Pop>
      {ph > 0 ? (
        <AbsoluteFill style={{ opacity: ph }}>
          <Pop x={540} y={490} at={s.cueS(0, "formula:") - 4}>
            <Panel w={1000} h={260} color={C.green} style={{ flexDirection: "row", gap: 24 }}>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 70, color: C.green, textShadow: glowText(C.green, 0.5) }}>σ(score) =</div>
              <div style={{ fontFamily: F, fontWeight: 800, color: C.text }}><Frac top="1" bot={<>1 + <Ez z="−score" c={C.yellow} /></>} size={64} /></div>
            </Panel>
          </Pop>
          <div style={{ position: "absolute", left: 40, right: 40, top: 660, display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ ...line(s.sent(1).from), alignSelf: "center" }}><Pill color={C.yellow} size={32}>e ≈ 2.718 (a constant)</Pill></div>
            <div style={{ ...line(s.cueS(1, "score")), padding: "20px 30px", borderRadius: 24, background: alpha(C.red, 0.14), border: `3px solid ${C.red}`, display: "flex", alignItems: "center", gap: 20, fontFamily: F, fontWeight: 800, fontSize: 46, color: C.text, whiteSpace: "nowrap" }}>
              <span style={{ color: C.red }}>−2:</span>
              <Frac top="1" bot={<>1 + <Ez z="2" /></>} size={44} />
              <span>=</span>
              <Frac top="1" bot="1 + 7.4" size={44} />
              <span>=</span>
              <span style={{ color: C.red, fontSize: 66, opacity: ease(frame, [s.cueS(1, "0.12.") - 4, s.cueS(1, "0.12.") + 4], [0, 1]) }}>0.12</span>
            </div>
            <div style={{ ...line(s.sent(2).from), padding: "20px 30px", borderRadius: 24, background: alpha(C.green, 0.14), border: `3px solid ${C.green}`, display: "flex", alignItems: "center", gap: 20, fontFamily: F, fontWeight: 800, fontSize: 46, color: C.text, whiteSpace: "nowrap" }}>
              <span style={{ color: C.green }}>+2:</span>
              <Frac top="1" bot={<>1 + <Ez z="−2" /></>} size={44} />
              <span>=</span>
              <Frac top="1" bot="1 + 0.14" size={44} />
              <span>=</span>
              <span style={{ color: C.green, fontSize: 66, opacity: ease(frame, [s.cueS(2, "0.88.") - 4, s.cueS(2, "0.88.") + 4], [0, 1]) }}>0.88</span>
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
      {frame >= P - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - ph }}>
          <Pop x={540} y={720} at={P}>
            <Panel w={1000} h={660} color={C.green}>
              <Plot at={-100}>
                <path d={drawPath(curve)} stroke={C.green} strokeWidth={8} fill="none" strokeLinecap="round" />
                {mark(2, C.red, "score −2 → 0.12", D + 20)}
                {mark(6, C.green, "score +2 → 0.88", D + 30)}
              </Plot>
            </Panel>
          </Pop>
          <Pop x={540} y={1110} at={s.cueS(3, "never") - 4}>
            <Pill color={C.green} size={34}>never below 0 · never above 1</Pill>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 7 — STEP 3: threshold 0.5 → 2 h: 12% FAIL · 6 h: 88% PASS
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const T = s.cueS(0, "0.5,");
  const A = s.sent(1).from, B = s.cueS(1, "6");
  const curve = Array.from({ length: 101 }, (_, i) => [X(i / 10), Y(sig(i / 10 - 4))] as [number, number]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="STEP 3 · THE THRESHOLD" c={C.yellow} t={<>above <span style={{ color: C.yellow }}>0.5</span> → pass</>} />
      </Pop>
      <Pop x={540} y={720} at={2}>
        <Panel w={1000} h={660} color={C.yellow}>
          <Plot at={-100}>
            <path d={drawPath(curve)} stroke={alpha(C.green, 0.7)} strokeWidth={6} fill="none" />
            <g opacity={ease(frame, [T - 4, T + 6], [0, 1])}>
              <rect x={X(0)} y={Y(1)} width={X(10.5) - X(0)} height={Y(0.5) - Y(1)} fill={alpha(C.green, 0.08)} />
              <rect x={X(0)} y={Y(0.5)} width={X(10.5) - X(0)} height={Y(0) - Y(0.5)} fill={alpha(C.red, 0.08)} />
              <line x1={X(0)} y1={Y(0.5)} x2={X(10.5)} y2={Y(0.5)} stroke={C.yellow} strokeWidth={5} strokeDasharray="12 8" />
              <text x={X(10.4)} y={Y(0.5) - 12} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={30} fill={C.yellow}>threshold 0.5</text>
              <text x={X(10.4)} y={Y(0.8)} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={30} fill={C.green}>PASS zone</text>
              <text x={X(10.4)} y={Y(0.2)} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={30} fill={C.red}>FAIL zone</text>
            </g>
            <g opacity={ease(frame, [A - 4, A + 6], [0, 1])}><circle cx={X(2)} cy={Y(sig(-2))} r={18} fill={C.red} /><text x={X(2)} y={Y(sig(-2)) - 30} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={C.red}>12% chance to pass → FAIL</text></g>
            <g opacity={ease(frame, [B - 4, B + 6], [0, 1])}><circle cx={X(6)} cy={Y(sig(2))} r={18} fill={C.green} /><text x={X(6)} y={Y(sig(2)) + 52} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={C.green}>88% chance → PASS</text></g>
          </Plot>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — WHERE'S THE REGRESSION: hours → linear score (REGRESSION) → sigmoid → probability (REGRESSION) → threshold → class
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const L = s.cueS(0, "linear"), P = s.cueS(0, "probability"), Cl = s.cueS(0, "Classification");
  const box = (t: string, sub: string, c: string, tag: string, tagC: string, at: number) => (
    <Side at={at - 4}>
      <div style={{ width: 1000, height: 150, boxSizing: "border-box", borderRadius: 24, background: alpha(c, 0.14), border: `4px solid ${c}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px" }}>
        <div><Txt size={42}>{t}</Txt><Txt size={28} font="body" color={C.dim}>{sub}</Txt></div>
        <div style={{ padding: "8px 18px", borderRadius: 999, background: tagC, fontFamily: F, fontWeight: 800, fontSize: 28, color: C.ink }}>{tag}</div>
      </div>
    </Side>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="SO WHERE'S THE REGRESSION?" c={C.cyan} t={<>regression <span style={{ color: C.cyan }}>inside</span> · class at the <span style={{ color: C.yellow }}>end</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 40, top: 380, display: "flex", flexDirection: "column", gap: 18 }}>
        {box("① linear score", "−4 + 1 × hours", C.cyan, "REGRESSION", C.cyan, L)}
        {box("② sigmoid → probability", "a number between 0 and 1", C.green, "REGRESSION", C.cyan, P)}
        {box("③ threshold 0.5", "pass / fail", C.yellow, "CLASSIFICATION", C.yellow, Cl)}
      </div>
      <Pop x={540} y={1000} at={s.sent(1).from - 4}>
        <Panel w={1000} h={190} color={C.violet} style={{ gap: 8 }}>
          <Txt size={30} font="body" color={C.dim}>technically, the linear part predicts</Txt>
          <Txt size={58}>log(odds) = <span style={{ color: C.red }}>−4</span> + <span style={{ color: C.green }}>1</span> × hours</Txt>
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
    { k: "WHY", t: "it models a continuous value", c: C.cyan, w: "because" },
    { k: "LINEAR", t: "a linear equation predicts the log odds", c: C.violet, w: "linear" },
    { k: "SIGMOID", t: "turns it into a probability, 0 to 1", c: C.green, w: "sigmoid" },
    { k: "THRESHOLD", t: "only then it becomes a classifier (0.5)", c: C.yellow, w: "threshold," },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={660} at={s.sent(0).from + 8}>
        <Panel w={1000} h={600} color={C.cyan} style={{ gap: 6 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "18px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 230, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>{r.k}</div>
                <Txt size={34} font="body" style={{ whiteSpace: "normal", width: 670, lineHeight: 1.25 }}>{r.t}</Txt>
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

// SCENE 10 — END CARD
export const S10: React.FC = () => {
  const s = useScene("s10");
  const FOL = s.sent(0).from;
  return (
    <AbsoluteFill>
      <Cta FOL={FOL} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
        chips={[{ l: "score → sigmoid", c: C.green }, { l: "→ threshold", c: C.yellow }]} />
    </AbsoluteFill>
  );
};
