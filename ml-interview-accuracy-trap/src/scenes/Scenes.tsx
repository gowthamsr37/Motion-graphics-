// ML Interview (unnumbered): the 99% accuracy trap. Hook: "99% is amazing" → REJECTED → the do-nothing model also scores 99%.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bookmark } from "../components/Guide";
import { Cta } from "../components/Cta";
import { Panel, Pill, Pop, Txt } from "../components/D2";
import { ease } from "../components/Motion";
import { alpha, glowText, theme } from "../theme";
import { SceneId, useScene } from "../timing";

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
const Chip: React.FC<{ t: string; c: string; size?: number }> = ({ t, c, size = 38 }) => (
  <div style={{ padding: "12px 24px", borderRadius: 16, background: alpha(c, 0.2), border: `4px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap" }}>{t}</div>
);


const Side: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Pop x={0} y={0} at={at} anchor="left" style={{ position: "relative", transform: "none" }}>{children}</Pop>
);

const FR = C.red; // fraud
const OK = C.green; // normal
// 10×10 grid of transactions (each dot = 10 transactions); dot 57 is the fraud block
const FRAUD = 57;
const Grid: React.FC<{ at: number; mode: "raw" | "lazy"; modeAt?: number; ringAt?: number; size?: number }> = ({ at, mode, modeAt = 99999, ringAt = 99999, size = 64 }) => {
  const frame = useCurrentFrame();
  const g = size + 14;
  return (
    <div style={{ position: "relative", width: g * 10, height: g * 10 }}>
      {Array.from({ length: 100 }, (_, i) => {
        const r = Math.floor(i / 10), c = i % 10;
        const p = ease(frame, [at + (r + c) * 1.2, at + (r + c) * 1.2 + 8], [0, 1]);
        const lazy = mode === "lazy" && frame >= modeAt + (r + c) * 1.5;
        const isF = i === FRAUD;
        const col = isF ? FR : OK;
        return (
          <div key={i} style={{ position: "absolute", left: c * g, top: r * g, width: size, height: size, borderRadius: 14, background: alpha(col, isF ? 0.85 : 0.35), border: `3px solid ${col}`, transform: `scale(${p})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.5, boxShadow: isF ? `0 0 ${18 + 10 * Math.sin(frame * 0.3)}px ${alpha(FR, 0.8)}` : undefined }}>
            {lazy ? (isF ? "❌" : "✓") : isF ? "💳" : ""}
          </div>
        );
      })}
      {frame >= ringAt && (
        <div style={{ position: "absolute", left: (FRAUD % 10) * g + size / 2, top: Math.floor(FRAUD / 10) * g + size / 2, width: size * 2.2, height: size * 2.2, transform: `translate(-50%, -50%) scale(${ease(frame, [ringAt, ringAt + 10], [2, 1])})`, borderRadius: "50%", border: `6px solid ${C.yellow}`, boxShadow: `0 0 30px ${alpha(C.yellow, 0.7)}` }} />
      )}
    </div>
  );
};
const Big: React.FC<{ children: React.ReactNode; c: string; size?: number }> = ({ children, c, size = 64 }) => (
  <div style={{ padding: "18px 40px", borderRadius: 24, background: alpha(c, 0.18), border: `5px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap", boxShadow: `0 0 40px ${alpha(c, 0.35)}` }}>{children}</div>
);
const BigNum: React.FC<{ v: string; c: string; size?: number }> = ({ v, c, size = 150 }) => <div style={{ fontFamily: F, fontWeight: 800, fontSize: size, color: c, textShadow: glowText(c, 0.6), lineHeight: 1 }}>{v}</div>;

// SCENE 1 — HOOK
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={-30}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={580} at={-30}>
          <Panel w={1000} h={500} color={C.cyan} style={{ gap: 10 }}>
            <Txt size={32} font="body" color={C.dim}>INTERVIEWER</Txt>
            <Txt size={50}>“Your fraud model is</Txt>
            <BigNum v="99%" c={C.green} size={170} />
            <Txt size={50}>accurate. Is it <span style={{ color: C.yellow }}>good</span>?”</Txt>
          </Panel>
        </Pop>
        <Pop x={540} y={1040} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 50, color: "#0A1A3A", whiteSpace: "nowrap" }}>Yes! 99% is<br />amazing 🤩</div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1050} size={110} />
      </div>
      {frame >= ANS - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={430} at={ANS}>
            <Txt size={52}>a model that does <span style={{ color: C.red }}>NOTHING</span> gets…</Txt>
          </Pop>
          <Pop x={540} y={720} at={ANS + 8}>
            <Panel w={760} h={440} color={C.red} style={{ gap: 6 }}>
              <div style={{ fontSize: 110 }}>😴🤖</div>
              <BigNum v="99%" c={C.green} />
              <Txt size={36} font="body" color={C.dim}>too.</Txt>
            </Panel>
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

// SCENE 2 — THE DATA: 1000 transactions, 10 fraud
export const S2: React.FC = () => {
  const s = useScene("s2");
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE DATA" c={C.cyan} t={<>1000 bank <span style={{ color: C.cyan }}>transactions</span> 🏦</>} />
      </Pop>
      <Pop x={540} y={720} at={0}>
        <Grid at={4} mode="raw" ringAt={s.sent(1).from} size={56} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1110, display: "flex", justifyContent: "center", gap: 22 }}>
        <Side at={s.sent(1).from}><Chip t="💳 10 fraud = 1%" c={FR} size={40} /></Side>
        <Side at={s.sent(2).from - 4}><Chip t="990 normal = 99%" c={OK} size={40} /></Side>
      </div>
      <Pop x={540} y={1210} at={s.sent(1).from + 10}>
        <Txt size={26} font="body" color={C.dim}>(each square = 10 transactions)</Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — THE LAZY MODEL: "not fraud" for everyone → 99%, caught 0
export const S3: React.FC = () => {
  const s = useScene("s3");
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE LAZIEST MODEL EVER 😴" c={C.yellow} t={<>always says <span style={{ color: C.green }}>“NOT FRAUD”</span></>} />
      </Pop>
      <Pop x={540} y={660} at={0}>
        <Grid at={-60} mode="lazy" modeAt={s.cueS(0, "every") - 4} ringAt={s.sent(2).from} size={50} />
      </Pop>
      <Pop x={540} y={1040} at={s.sent(1).from - 4}>
        <Big c={C.green}>990 / 1000 = <span style={{ color: C.green }}>99%</span> accuracy</Big>
      </Pop>
      <Stamp at={s.cueS(2, "zero") - 4} text="CAUGHT 0 FRAUDS" y={1130} c={C.red} size={72} />
    </AbsoluteFill>
  );
};

// SCENE 4 — WHY: imbalanced data · the desert weatherman
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s4");
  const A = s.sent(1).from;
  const w = ease(frame, [A - 6, A + 20], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="WHY?" c={C.orange} t={<>the data is <span style={{ color: C.orange }}>imbalanced</span> ⚖️</>} />
      </Pop>
      <Pop x={540} y={520} at={4}>
        <Panel w={1000} h={300} color={C.orange} style={{ gap: 22, alignItems: "flex-start", paddingLeft: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}><div style={{ width: 760 * w, height: 70, borderRadius: 12, background: OK }} /><Txt size={44} color={OK}>99%</Txt></div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}><div style={{ width: 12 * w, minWidth: 8, height: 70, borderRadius: 6, background: FR }} /><Txt size={44} color={FR}>1% fraud</Txt></div>
        </Panel>
      </Pop>
      <Pop x={540} y={720} at={A + 6}>
        <Txt size={36} font="body">accuracy listens to the <span style={{ color: OK }}>big class</span>, ignores the <span style={{ color: FR }}>rare one</span></Txt>
      </Pop>
      <Pop x={540} y={960} at={s.sent(2).from - 4}>
        <Panel w={1000} h={300} color={C.yellow} style={{ flexDirection: "row", gap: 30 }}>
          <div style={{ fontSize: 130 }}>🏜️</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
            <Txt size={42}>weatherman: <span style={{ color: C.yellow }}>“no rain”</span> ☀️</Txt>
            <Txt size={38} color={C.green}>right 99% of the time</Txt>
            <Txt size={38} color={C.red}>…completely useless</Txt>
          </div>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 5 — CHECK RECALL (and precision)
export const S5: React.FC = () => {
  const s = useScene("s5");
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="CHECK THIS INSTEAD" c={C.cyan} t={<><span style={{ color: C.cyan }}>recall</span> + <span style={{ color: C.violet }}>precision</span></>} />
      </Pop>
      <Pop x={540} y={500} at={s.cueS(0, "frauds,") - 4}>
        <Panel w={1000} h={280} color={C.cyan} style={{ gap: 12 }}>
          <Txt size={44} color={C.cyan}>RECALL</Txt>
          <Txt size={38}>frauds caught ÷ all real frauds</Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={760} at={s.sent(1).from - 4}>
        <Big c={C.red} size={70}>0 ÷ 10 = <span style={{ color: C.red }}>0%</span> 😱</Big>
      </Pop>
      <Pop x={540} y={1020} at={s.sent(2).from - 4}>
        <Panel w={1000} h={260} color={C.violet} style={{ gap: 12 }}>
          <Txt size={44} color={C.violet}>PRECISION</Txt>
          <Txt size={38}>real frauds ÷ everything you flagged</Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// cards list used by S6 and S7
const Cards: React.FC<{ id: SceneId; tag: string; c: string; title: React.ReactNode; items: { e: string; t: string; w: [number, string] }[] }> = ({ id, tag, c, title, items }) => {
  const s = useScene(id);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag={tag} c={c} t={title} />
      </Pop>
      <div style={{ position: "absolute", left: 40, right: 40, top: 390, display: "flex", flexDirection: "column", gap: 26 }}>
        {items.map((it, i) => (
          <Side key={i} at={s.cueS(it.w[0], it.w[1]) - 4}>
            <div style={{ display: "flex", alignItems: "center", gap: 30, padding: "30px 34px", borderRadius: 26, background: alpha(c, 0.12), border: `4px solid ${alpha(c, 0.8)}`, width: 1000, boxSizing: "border-box" }}>
              <div style={{ fontSize: 80 }}>{it.e}</div>
              <Txt size={42} style={{ whiteSpace: "normal", textAlign: "left" }}>{it.t}</Txt>
            </div>
          </Side>
        ))}
      </div>
    </AbsoluteFill>
  );
};
export const S6: React.FC = () => (
  <Cards id="s6" tag="THE FIX" c={C.green} title={<>how to <span style={{ color: C.green }}>fix it</span> 🛠️</>}
    items={[{ e: "🧮", t: "look at the confusion matrix", w: [1, "confusion"] }, { e: "🎯", t: "precision · recall · F1 score", w: [1, "precision,"] }, { e: "⚖️", t: "class weights · oversample the rare class", w: [2, "weight,"] }, { e: "🎚️", t: "lower the decision threshold", w: [2, "lower"] }]} />
);
export const S7: React.FC = () => (
  <Cards id="s7" tag="WHERE IT HIDES" c={C.orange} title={<>everywhere <span style={{ color: C.orange }}>rare things</span> matter</>}
    items={[{ e: "🩺", t: "cancer screening", w: [1, "Cancer"] }, { e: "🏭", t: "factory defects", w: [1, "factory"] }, { e: "🚪", t: "customers about to leave (churn)", w: [1, "customers"] }]} />
);

// SCENE 8 — THE PERFECT ANSWER
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const R = [
    { k: "NOT NECESSARILY", t: "fraud is rare: a “no fraud” model also gets 99%", c: C.red, w: "necessarily." },
    { k: "CHECK", t: "confusion matrix · recall · precision · F1", c: C.cyan, w: "check" },
    { k: "FIX", t: "class weights or resampling", c: C.green, w: "handle" },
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
                <div style={{ width: 280, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 24, color: C.ink }}>{r.k}</div>
                <Txt size={36} font="body" style={{ whiteSpace: "normal", width: 620, lineHeight: 1.25, textAlign: "left" }}>{r.t}</Txt>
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

// SCENE 9 — END CARD
export const S9: React.FC = () => {
  const s = useScene("s9");
  return (
    <AbsoluteFill>
      <Cta FOL={s.sent(0).from} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
        chips={[{ l: "99% can mean 0 caught", c: C.red }, { l: "check recall", c: C.cyan }]} />
    </AbsoluteFill>
  );
};
