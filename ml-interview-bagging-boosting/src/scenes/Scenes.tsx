// ML Interview (unnumbered): bagging vs boosting.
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
const Tree: React.FC<{ c: string; s?: number }> = ({ c, s = 1 }) => (
  <svg width={110 * s} height={120 * s} viewBox="0 0 110 120">
    <path d="M55 6 L100 86 H10 Z" fill={alpha(c, 0.35)} stroke={c} strokeWidth={5} strokeLinejoin="round" />
    <rect x={47} y={86} width={16} height={28} rx={4} fill={c} />
  </svg>
);
const Arrow: React.FC<{ w?: number; c?: string }> = ({ w = 70, c = C.text }) => (
  <svg width={w} height={40} viewBox={`0 0 ${w} 40`}><path d={`M4 20 H${w - 16} M${w - 26} 8 L${w - 6} 20 L${w - 26} 32`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const ROWC = [C.cyan, C.orange, C.green, C.violet, C.yellow, C.red, "#F472B6", "#94A3B8"];
const Dot: React.FC<{ c: string; r?: number }> = ({ c, r = 22 }) => <div style={{ width: r * 2, height: r * 2, borderRadius: r, background: c }} />;

// SCENE 1 — HOOK: interviewer card → "uh… both use many trees?" → REJECTED → SELECTED + 4 parts → save
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const CH = [
    { t: "HOW EACH TRAINS", w: "trains,", c: C.cyan },
    { t: "WHAT IT FIXES", w: "fixes,", c: C.orange },
    { t: "WHEN TO USE WHICH", w: "which.", c: C.green },
    { t: "THE PERFECT ANSWER", w: "Save", c: C.violet },
  ];
  const BG = s.cueS(0, "bagging");
  const BS = s.cueS(0, "boosting?");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={490} at={0}>
          <Panel w={1000} h={320} color={C.cyan} style={{ gap: 12 }}>
            <Txt size={34} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 62, color: C.text, textAlign: "center", lineHeight: 1.15 }}>
              “What's the difference between<br />
              <span style={{ color: C.cyan, textShadow: glowText(C.cyan, 0.5) }}>bagging</span> and <span style={{ color: C.orange, textShadow: glowText(C.orange, 0.5) }}>boosting</span>?”
            </div>
          </Panel>
        </Pop>
        <div style={{ position: "absolute", left: 0, right: 0, top: 690, display: "flex", justifyContent: "center", alignItems: "center", gap: 60 }}>
          <Side at={BG - 2}>
            <div style={{ display: "flex", gap: 6 }}>{[0, 1, 2].map((i) => <Tree key={i} c={C.cyan} s={0.8} />)}</div>
          </Side>
          <Side at={BS - 2}>
            <div style={{ display: "flex", alignItems: "center", gap: 0 }}>{[0, 1, 2].map((i) => <React.Fragment key={i}>{i ? <Arrow w={44} c={C.orange} /> : null}<Tree c={C.orange} s={0.65} /></React.Fragment>)}</div>
          </Side>
        </div>
        <Pop x={540} y={1050} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 50, color: "#0A1A3A", whiteSpace: "nowrap" }}>
              uh… both use<br />many trees? 🌲🌲
            </div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1060} size={110} />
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
          <Pop x={540} y={1110} at={s.cueS(2, "Save") + 6}>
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

// SCENE 2 — WHAT THEY SHARE: weak trees → one strong model; the difference: together ‖ vs one after another →
export const S2: React.FC = () => {
  const s = useScene("s2");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHAT THEY SHARE" c={C.yellow} t={<>both are <span style={{ color: C.yellow }}>ensembles</span></>} />
      </Pop>
      <Pop x={540} y={540} at={s.cueS(0, "weak") - 4}>
        <Panel w={1000} h={300} color={C.yellow} style={{ flexDirection: "row", gap: 30 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ display: "flex" }}>{[0, 1, 2, 3].map((i) => <Tree key={i} c={C.dim} s={0.7} />)}</div>
            <Txt size={32} font="body" color={C.dim}>many weak models</Txt>
          </div>
          <Side at={s.cueS(0, "combine") - 2}><Arrow w={90} c={C.yellow} /></Side>
          <Side at={s.cueS(0, "strong") - 4}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <Tree c={C.yellow} s={1.5} />
              <Txt size={32} font="body" color={C.yellow}>one strong model 💪</Txt>
            </div>
          </Side>
        </Panel>
      </Pop>
      <Pop x={540} y={790} at={s.cueS(1, "how") - 4}>
        <Txt size={46}>the difference: <span style={{ color: C.yellow }}>HOW they train</span></Txt>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center", gap: 30 }}>
        <Side at={s.cueS(1, "Together,") - 4}>
          <Panel w={470} h={260} color={C.cyan} style={{ gap: 10 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 220, height: 16, borderRadius: 8, background: C.cyan }} />)}</div>
            <Txt size={40} color={C.cyan}>TOGETHER</Txt>
            <Txt size={30} font="body" color={C.dim}>bagging</Txt>
          </Panel>
        </Side>
        <Side at={s.cueS(1, "after") - 4}>
          <Panel w={470} h={260} color={C.orange} style={{ gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center" }}>{[0, 1, 2].map((i) => <React.Fragment key={i}>{i ? <Arrow w={40} c={C.orange} /> : null}<div style={{ width: 44, height: 44, borderRadius: 10, background: C.orange }} /></React.Fragment>)}</div>
            <Txt size={40} color={C.orange}>ONE AFTER ANOTHER</Txt>
            <Txt size={30} font="body" color={C.dim}>boosting</Txt>
          </Panel>
        </Side>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 3 — BAGGING: 8 rows → 3 bootstrap bags (with repeats) → 3 trees train in parallel → vote ✓ ✓ ✗ → majority ✓
const BAGS = [[0, 2, 2, 5, 7], [1, 1, 3, 4, 6], [0, 3, 5, 6, 6]];
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const SMP = s.cueS(0, "random");
  const PAR = s.cueS(1, "parallel.");
  const VOTE = s.cueS(1, "vote,");
  const MAJ = s.cueS(1, "majority");
  const RF = s.cueS(2, "Random");
  const train = ease(frame, [PAR - 4, PAR + 20], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="1 · BAGGING" c={C.cyan} t={<><span style={{ color: C.cyan }}>B</span>ootstrap <span style={{ color: C.cyan }}>agg</span>regat<span style={{ color: C.cyan }}>ing</span></>} />
      </Pop>
      <Pop x={540} y={400} at={4}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Txt size={30} font="body" color={C.dim}>data rows</Txt>
          {ROWC.map((c, i) => <Dot key={i} c={c} r={20} />)}
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, display: "flex", justifyContent: "center", gap: 30 }}>
        {BAGS.map((b, k) => (
          <Side key={k} at={SMP + k * 6}>
            <div style={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={{ width: 280, padding: "14px 10px", borderRadius: 20, border: `4px solid ${C.cyan}`, background: alpha(C.cyan, 0.12), display: "flex", justifyContent: "center", gap: 6 }}>
                {b.map((r, j) => {
                  const rep = b.indexOf(r) !== j;
                  return <div key={j} style={{ position: "relative" }}><Dot c={ROWC[r]} r={20} />{rep && frame >= s.cueS(0, "repeats.") - 2 ? <div style={{ position: "absolute", inset: -6, borderRadius: 26, border: `3px solid ${C.text}` }} /> : null}</div>;
                })}
              </div>
              <Txt size={26} font="body" color={C.dim}>sample {k + 1}</Txt>
              <div style={{ opacity: train > 0 ? 1 : 0.15, transform: `scale(${0.6 + 0.4 * train})` }}><Tree c={C.cyan} s={1.1} /></div>
              <div style={{ width: 200, height: 12, borderRadius: 6, background: alpha(C.text, 0.15), overflow: "hidden" }}><div style={{ width: `${train * 100}%`, height: "100%", background: C.cyan }} /></div>
              <div style={{ opacity: ease(frame, [VOTE + k * 4, VOTE + k * 4 + 6], [0, 1]), fontFamily: F, fontWeight: 800, fontSize: 64, color: k === 1 ? C.red : C.green }}>{k === 1 ? "✗" : "✓"}</div>
            </div>
          </Side>
        ))}
      </div>
      <Pop x={540} y={940} at={PAR - 2} out={MAJ - 4}>
        <Pill color={C.cyan} size={32}>all at the same time ‖ parallel</Pill>
      </Pop>
      <Pop x={540} y={940} at={MAJ - 2}>
        <Pill color={C.green} size={38} solid>MAJORITY VOTE → ✓</Pill>
      </Pop>
      <Pop x={540} y={1080} at={s.cueS(2, "hundred") - 4}>
        <Txt size={38} font="body">🧑🧑🧑 ask 100 friends, go with the majority</Txt>
      </Pop>
      <Pop x={540} y={1170} at={RF - 4}>
        <Pill color={C.cyan} size={36} solid>RANDOM FOREST = BAGGING 🌲</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — WHAT BAGGING FIXES: 3 wiggly overfit curves (different mistakes) → their average is smooth → ↓ VARIANCE
const wig = (seed: number) => (x: number) => 260 - x * 0.22 + Math.sin(x * 0.045 + seed) * 55 + Math.sin(x * 0.11 + seed * 2) * 30;
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s4");
  const DIF = s.cueS(1, "different");
  const CAN = s.cueS(1, "cancel");
  const fs = [wig(0), wig(2.1), wig(4.2)];
  const avg = (x: number) => (fs[0](x) + fs[1](x) + fs[2](x)) / 3 * (1 - ease(frame, [CAN, CAN + 20], [0, 1])) + (260 - x * 0.22) * ease(frame, [CAN, CAN + 20], [0, 1]);
  const path = (f: (x: number) => number) => Array.from({ length: 81 }, (_, i) => `${i ? "L" : "M"}${20 + i * 10} ${f(i * 10)}`).join(" ");
  const cols = [C.cyan, C.orange, C.violet];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHY BAGGING WORKS" c={C.cyan} t={<>one deep tree <span style={{ color: C.red }}>overfits</span></>} />
      </Pop>
      <Pop x={540} y={660} at={4}>
        <Panel w={1000} h={500} color={C.cyan}>
          <svg width={880} height={420} viewBox="0 0 860 420">
            {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={30 + i * 38} cy={260 - i * 38 * 0.22 + ((i * 53) % 70) - 35} r={9} fill={alpha(C.text, 0.7)} />)}
            <path d={path(fs[0])} stroke={cols[0]} strokeWidth={6} fill="none" opacity={ease(frame, [s.cueS(0, "overfits.") - 4, s.cueS(0, "overfits.") + 8], [0, 1])} />
            {[1, 2].map((k) => <path key={k} d={path(fs[k])} stroke={cols[k]} strokeWidth={6} fill="none" opacity={ease(frame, [DIF + k * 5, DIF + k * 5 + 8], [0, 1]) * (1 - 0.6 * ease(frame, [CAN, CAN + 12], [0, 1]))} />)}
            <path d={path(avg)} stroke={C.green} strokeWidth={10} fill="none" opacity={ease(frame, [CAN - 4, CAN + 6], [0, 1])} />
          </svg>
        </Panel>
      </Pop>
      <Pop x={540} y={980} at={s.cueS(0, "noise") - 4} out={DIF - 4}>
        <Txt size={40} font="body">it memorizes the <span style={{ color: C.red }}>noise</span></Txt>
      </Pop>
      <Pop x={540} y={980} at={CAN - 2}>
        <Txt size={40} font="body">different mistakes <span style={{ color: C.green }}>cancel out</span> in the vote</Txt>
      </Pop>
      <Pop x={540} y={1110} at={s.cueS(1, "variance.") - 6}>
        <Pill color={C.cyan} size={44} solid>BAGGING ↓ VARIANCE</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 5 — BOOSTING: tree 1 → tree 2 → tree 3 in a chain; misclassified points grow; error 30% → 18% → 9%; the student
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const SEQ = s.cueS(0, "sequence.");
  const MIS = s.cueS(1, "mistakes");
  const SHR = s.cueS(1, "shrinks");
  const ST = s.cueS(2, "student");
  const ERR = [30, 18, 9];
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="2 · BOOSTING" c={C.orange} t={<>one after another, <span style={{ color: C.orange }}>in a sequence</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", alignItems: "center", gap: 6 }}>
        {[0, 1, 2].map((k) => (
          <React.Fragment key={k}>
            {k ? <Side at={SEQ - 6 + k * 10}><Arrow w={70} c={C.orange} /></Side> : null}
            <Side at={SEQ - 10 + k * 10}>
              <div style={{ width: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                <Tree c={C.orange} s={0.9 + k * 0.05} />
                <Txt size={30}>model {k + 1}</Txt>
                <div style={{ display: "flex", gap: 6, height: 50, alignItems: "center" }}>
                  {Array.from({ length: 6 }, (_, j) => {
                    const wrong = j < 3 - k;
                    const g = wrong ? 1 + 0.5 * ease(frame, [MIS + k * 6, MIS + k * 6 + 8], [0, 1]) : 1;
                    return <div key={j} style={{ width: 22 * g, height: 22 * g, borderRadius: 13 * g, background: wrong ? C.red : C.green }} />;
                  })}
                </div>
                <div style={{ opacity: ease(frame, [SHR + k * 6, SHR + k * 6 + 8], [0, 1]), fontFamily: F, fontWeight: 800, fontSize: 48, color: k === 2 ? C.green : C.orange }}>{ERR[k]}% error</div>
              </div>
            </Side>
          </React.Fragment>
        ))}
      </div>
      <Pop x={540} y={810} at={MIS - 2}>
        <Txt size={38} font="body">each new model <span style={{ color: C.red }}>focuses on the mistakes</span> ● of the last</Txt>
      </Pop>
      <Pop x={540} y={960} at={ST - 4}>
        <Panel w={1000} h={170} color={C.violet} style={{ flexDirection: "row", gap: 24 }}>
          <div style={{ fontSize: 70 }}>🧑‍🎓</div>
          <Txt size={32} font="body" style={{ whiteSpace: "normal", width: 820, lineHeight: 1.25 }}>studies only the questions they got <span style={{ color: C.red }}>wrong</span>, test after test</Txt>
        </Panel>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1100, display: "flex", justifyContent: "center", gap: 20 }}>
        {[["AdaBoost", "AdaBoost,"], ["Gradient boosting", "gradient"], ["XGBoost", "XGBoost"]].map(([t, w]) => <Side key={t} at={s.cueS(2, w) - 4}><Chip t={t} c={C.orange} size={34} /></Side>)}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 6 — WHAT BOOSTING FIXES: stumps stack into a staircase that hugs the curve → ↓ BIAS; the catch: test error U-curve
// with an early-stopping marker
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const STK = s.cueS(0, "stacked");
  const C2 = s.sent(1).from;
  const top = 1 - ease(frame, [C2 - 8, C2], [0, 1]);
  const truth = (x: number) => 300 - 220 * Math.sin((x / 820) * Math.PI * 0.9);
  const n = Math.round(1 + 15 * ease(frame, [STK - 6, STK + 40], [0, 1]));
  const stair = Array.from({ length: n }, (_, i) => { const w = 820 / n; const xm = (i + 0.5) * w; return `${i ? "L" : "M"}${20 + i * w} ${truth(xm)} H${20 + (i + 1) * w}`; }).join(" ");
  const ES = s.cueS(1, "early");
  const tr = (x: number) => 370 - 290 * Math.exp(-x / 220);
  const te = (x: number) => 330 - 250 * Math.exp(-x / 200) - 0.0012 * (x - 300) * (x - 300) * (x > 300 ? 1 : 0);
  const pth = (f: (x: number) => number, upto: number) => Array.from({ length: 82 }, (_, i) => i * 10).filter((x) => x <= upto).map((x, i) => `${i ? "L" : "M"}${40 + x} ${f(x)}`).join(" ");
  const grow = 810 * ease(frame, [C2, C2 + 40], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHY BOOSTING WORKS" c={C.orange} t={top > 0.5 ? <>weak alone, <span style={{ color: C.orange }}>strong stacked</span></> : <>the catch: <span style={{ color: C.red }}>it can overfit</span></>} />
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={660} at={4}>
          <Panel w={1000} h={500} color={C.orange} style={{ gap: 6 }}>
            <svg width={880} height={380} viewBox="0 0 860 380">
              <path d={Array.from({ length: 83 }, (_, i) => `${i ? "L" : "M"}${20 + i * 10} ${truth(i * 10)}`).join(" ")} stroke={alpha(C.text, 0.5)} strokeWidth={5} strokeDasharray="10 8" fill="none" />
              <path d={stair} stroke={C.orange} strokeWidth={8} fill="none" />
            </svg>
            <Txt size={30} font="body" color={C.dim}>{n} small trees stacked</Txt>
          </Panel>
        </Pop>
        <Pop x={540} y={1100} at={s.cueS(0, "bias.") - 6}>
          <Pill color={C.orange} size={44} solid>BOOSTING ↓ BIAS</Pill>
        </Pop>
      </div>
      {frame >= C2 - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={660} at={C2}>
            <Panel w={1000} h={520} color={C.red}>
              <svg width={900} height={440} viewBox="0 0 900 440">
                <line x1={40} y1={400} x2={880} y2={400} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
                <text x={870} y={432} textAnchor="end" fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.dim}>more trees →</text>
                <path d={pth(tr, grow)} stroke={C.green} strokeWidth={6} fill="none" />
                <path d={pth(te, grow)} stroke={C.red} strokeWidth={6} fill="none" />
                <text x={60} y={40} fontFamily={theme.fonts.body} fontWeight={800} fontSize={26} fill={C.green}>train error ↓</text>
                <text x={60} y={74} fontFamily={theme.fonts.body} fontWeight={800} fontSize={26} fill={C.red}>test error ↓ then ↑</text>
                <g opacity={ease(frame, [ES - 4, ES + 6], [0, 1])}>
                  <line x1={340} y1={60} x2={340} y2={400} stroke={C.yellow} strokeWidth={5} strokeDasharray="10 8" />
                  <text x={350} y={110} fontFamily={F} fontWeight={800} fontSize={30} fill={C.yellow}>stop here ✋</text>
                </g>
              </svg>
            </Panel>
          </Pop>
          <Pop x={540} y={1080} at={ES - 4}>
            <Pill color={C.yellow} size={38} solid>TUNE IT + EARLY STOPPING</Pill>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 7 — SIDE BY SIDE: comparison table; bagging cells on its words, boosting cells on its words
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const R = [
    { k: "TRAINS", a: "in parallel ‖", b: "in sequence →", wa: "parallel,", wb: "sequence," },
    { k: "REDUCES", a: "variance", b: "bias", wa: "variance,", wb: "bias," },
    { k: "OVERFITTING", a: "hard to overfit", b: "can overfit", wa: "overfit.", wb: "tuning." },
    { k: "ACCURACY", a: "strong", b: "usually higher", wa: "overfit.", wb: "accurate," },
    { k: "EXAMPLE", a: "random forest", b: "XGBoost", wa: "overfit.", wb: "tuning." },
  ];
  const cell = (t: string, c: string, at: number) => {
    const p = ease(frame, [at - 3, at + 6], [0, 1]);
    return <div style={{ width: 330, height: 120, borderRadius: 18, background: alpha(c, 0.16 * p), border: `3px solid ${alpha(c, p)}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.15 + 0.85 * p }}><Txt size={36}>{t}</Txt></div>;
  };
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="SIDE BY SIDE" c={C.green} t={<><span style={{ color: C.cyan }}>bagging</span> vs <span style={{ color: C.orange }}>boosting</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 40, top: 380, width: 1000, display: "grid", gridTemplateColumns: "300px 330px 330px", gap: 14, alignItems: "center" }}>
        <div />
        <Txt size={40} color={C.cyan} style={{ textAlign: "center" }}>BAGGING</Txt>
        <Txt size={40} color={C.orange} style={{ textAlign: "center" }}>BOOSTING</Txt>
        {R.map((r) => (
          <React.Fragment key={r.k}>
            <Txt size={32} font="body" color={C.dim}>{r.k}</Txt>
            {cell(r.a, C.cyan, s.cueS(1, r.wa))}
            {cell(r.b, C.orange, s.cueS(1, r.wb))}
          </React.Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 8 — WHEN TO USE WHICH: bagging (overfitting, little tuning) · boosting (top accuracy, tabular, time to tune) → Kaggle
export const S8: React.FC = () => {
  const s = useScene("s8");
  const card = (k: string, c: string, lines: string[]) => (
    <Panel w={1000} h={260} color={c} style={{ alignItems: "flex-start", padding: "0 40px", gap: 12 }}>
      <Txt size={50} color={c}>{k}</Txt>
      {lines.map((l) => <Txt key={l} size={36} font="body">{l}</Txt>)}
    </Panel>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHEN TO USE WHICH" c={C.yellow} t={<>the <span style={{ color: C.yellow }}>decision</span></>} />
      </Pop>
      <Pop x={540} y={520} at={s.cueS(0, "Bagging,") - 4}>{card("BAGGING 🌲🌲🌲", C.cyan, ["✓ your model overfits (high variance)", "✓ strong result with little tuning"])}</Pop>
      <Pop x={540} y={820} at={s.cueS(1, "Boosting,") - 4}>{card("BOOSTING 🌲→🌲→🌲", C.orange, ["✓ you need top accuracy on tabular data", "✓ you have time to tune"])}</Pop>
      <Pop x={540} y={1080} at={s.cueS(1, "Kaggle") - 4}>
        <Pill color={C.yellow} size={38} solid>🏆 WHY XGBOOST WINS KAGGLE</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — THE PERFECT ANSWER (save)
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const R = [
    { k: "BOTH", t: "ensembles of weak models", c: C.yellow, w: "ensembles." },
    { k: "BAGGING", t: "parallel, bootstrap samples, vote → ↓ variance (random forest)", c: C.cyan, w: "Bagging" },
    { k: "BOOSTING", t: "sequence, each fixes the last one's errors → ↓ bias (XGBoost)", c: C.orange, w: "Boosting" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={640} at={s.sent(0).from + 8}>
        <Panel w={1000} h={540} color={C.cyan} style={{ gap: 6 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "22px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 220, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>{r.k}</div>
                <Txt size={34} font="body" style={{ whiteSpace: "normal", width: 680, lineHeight: 1.25 }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1030} at={s.cueS(2, "selected.") - 4}>
        <Pill color={C.green} size={36} solid>THE ANSWER THAT GETS YOU SELECTED ✓</Pill>
      </Pop>
      <Pop x={540} y={1130} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 10 — QUIZ: model overfits badly → B, bagging + END CARD
const OPTS = [{ l: "Boosting", c: C.orange }, { l: "Bagging", c: C.cyan }, { l: "Deeper trees", c: C.green }, { l: "More features", c: C.violet }];
export const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s10");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "more?");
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
              <Txt size={48}>your model <span style={{ color: C.red }}>overfits badly</span></Txt>
              <Txt size={48}>which one helps more?</Txt>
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
          chips={[{ l: "Bagging ↓ variance", c: C.cyan }, { l: "Boosting ↓ bias", c: C.orange }]} />
      ) : null}
    </AbsoluteFill>
  );
};
