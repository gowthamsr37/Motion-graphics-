// Precision vs recall: most-loved-interview-question hook, side-by-side meaning + calculation, 5 examples each.
// Running example: a spam filter on 200 emails — TP 30, FP 20, FN 10, TN 140.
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
const PC = C.cyan; // precision
const RC = C.orange; // recall
const PEX = [
  { i: "📧", t: "Spam filters", d: "losing an important email hurts" },
  { i: "▶️", t: "YouTube recommendations", d: "bad suggestions make people leave" },
  { i: "🔍", t: "Search results", d: "top results must be relevant" },
  { i: "📈", t: "Stock buy signals", d: "a false signal loses real money" },
  { i: "⚖️", t: "Convicting in court", d: "never punish an innocent person" },
];
const REX = [
  { i: "🩺", t: "Cancer screening", d: "a missed patient can cost a life" },
  { i: "💳", t: "Fraud detection", d: "one missed fraud costs lakhs" },
  { i: "🛂", t: "Airport security", d: "can't miss a single weapon" },
  { i: "🚗", t: "Faulty car brakes", d: "every defect must be caught" },
  { i: "🦠", t: "COVID testing", d: "a missed case spreads the virus" },
];
const Dots: React.FC<{ g: number; r: number; gr?: number; at: number; cols?: number }> = ({ g, r, gr = 0, at, cols = 10 }) => {
  const frame = useCurrentFrame();
  const all = [...Array(g).fill(C.green), ...Array(r).fill(C.red), ...Array(gr).fill(alpha(C.text, 0.25))];
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 30px)`, gap: 8 }}>
      {all.map((c, i) => <div key={i} style={{ width: 30, height: 30, borderRadius: 15, background: c, opacity: ease(frame, [at + i * 0.6, at + 4 + i * 0.6], [0, 1]) }} />)}
    </div>
  );
};

// SCENE 1 — HOOK: ❤️ most loved interview question + the whole precision | recall cheat sheet, visible at frame 0 and alive:
// columns float in opposite phase, a spinning VS badge, examples light up one by one (scanner), a shine sweeps each card
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const T2 = s.sent(1).from;
  const pulse = frame >= T2 - 4 && frame < T2 + 30 ? 1 + 0.025 * Math.sin(((frame - T2 + 4) / 34) * Math.PI) : 1;
  const scan = frame < 120 ? -1 : Math.floor(frame / 14) % 5; // scanner starts once everything is on screen
  // build-up: everything lands one after the other within 4 s (120 frames)
  const rv = (t: number) => ease(frame, [t, t + 7], [0, 1]);
  const pop = (t: number) => ({ opacity: rv(t), transform: `scale(${0.6 + 0.4 * rv(t)})` });
  const col = (k: string, c: string, f: string, when: string, ex: typeof PEX, phase: number, side: number, t0: number) => {
    const bob = Math.sin(frame * 0.07 + phase) * 8;
    const shine = ((frame * 9 + phase * 300) % 1400) - 300;
    return (
      <div style={{ opacity: rv(t0), position: "relative", overflow: "hidden", width: 490, height: 930, boxSizing: "border-box", borderRadius: 32, background: alpha(c, 0.12), border: `4px solid ${c}`, boxShadow: `0 0 ${26 + 10 * Math.sin(frame * 0.1 + phase)}px ${alpha(c, 0.45)}`, display: "flex", flexDirection: "column", alignItems: "center", padding: "30px 20px", gap: 14, transform: `translateY(${bob}px)` }}>
        <div style={{ position: "absolute", top: shine, left: -60, width: 620, height: 90, background: `linear-gradient(180deg, transparent, ${alpha("#FFFFFF", 0.07)}, transparent)`, transform: "rotate(-12deg)", pointerEvents: "none" }} />
        <div style={{ ...pop(t0 + 4), fontFamily: F, fontWeight: 800, fontSize: 70, color: c, textShadow: glowText(c, 0.5) }}>{k}</div>
        <div style={{ ...pop(t0 + 10), padding: "8px 20px", borderRadius: 999, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 28, color: C.ink }}>{when}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 10, width: "100%" }}>
          {ex.map((e, i) => {
            const on = i === scan;
            const tt = 30 + i * 14 + (side > 0 ? 7 : 0);
            return (
              <div key={e.t} style={{ opacity: rv(tt), display: "flex", alignItems: "center", gap: 14, height: 100, boxSizing: "border-box", padding: "0 16px", borderRadius: 18, background: on ? alpha(c, 0.28) : "rgba(10,14,40,0.6)", border: `3px solid ${on ? c : "transparent"}`, transform: `translateX(${on ? side * 6 : (1 - rv(tt)) * side * 60}px) scale(${on ? 1.03 : 1})` }}>
                <span style={{ fontSize: 46 }}>{e.i}</span>
                <Txt size={e.t.length > 18 ? 27 : 32} font="body">{e.t}</Txt>
              </div>
            );
          })}
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Pop x={540} y={210} at={-30}>
        <Pill color={C.red} size={32} solid>❤️ MOST LOVED INTERVIEW QUESTION</Pill>
      </Pop>
      <Pop x={540} y={320} at={-30}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 74, whiteSpace: "nowrap", transform: `scale(${1 + 0.02 * Math.sin(frame * 0.12)})` }}><span style={{ color: PC }}>PRECISION</span> <span style={{ color: C.dim, fontSize: 52 }}>or</span> <span style={{ color: RC }}>RECALL</span>?</div>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 410, display: "flex", justifyContent: "center", gap: 30, transform: `scale(${pulse})`, transformOrigin: "540px 450px" }}>
        {col("PRECISION", PC, "TP / (TP + FP)", "false alarms costly", PEX, 0, -1, 6)}
        {col("RECALL", RC, "TP / (TP + FN)", "misses costly", REX, Math.PI, 1, 12)}
      </div>
      <div style={{ opacity: rv(100), position: "absolute", left: 540, top: 1300, transform: `translate(-50%, -50%) rotate(${Math.sin(frame * 0.08) * 12}deg) scale(${1 + 0.08 * Math.sin(frame * 0.16)})`, width: 90, height: 90, borderRadius: 45, background: C.yellow, boxShadow: `0 0 30px ${C.yellow}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 40, color: C.ink, zIndex: 3 }}>VS</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1560, display: "flex", justifyContent: "center", gap: 30 }}>
        {[{ k: "PRECISION", c: PC, bot: "TP + FP", ph: 0, t: 104 }, { k: "RECALL", c: RC, bot: "TP + FN", ph: Math.PI, t: 112 }].map((x) => (
          <div key={x.k} style={{ ...pop(x.t), width: 490, height: 230, boxSizing: "border-box", borderRadius: 28, background: "rgba(10,14,40,0.92)", border: `4px solid ${x.c}`, boxShadow: `0 0 ${22 + 10 * Math.sin(frame * 0.1 + x.ph)}px ${alpha(x.c, 0.5)}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: x.c, writingMode: "horizontal-tb" }}>{x.k === "PRECISION" ? "P =" : "R ="}</div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: C.green }}>TP</div>
              <div style={{ width: 250, height: 7, borderRadius: 4, background: C.text, margin: "4px 0" }} />
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: 60, color: C.text }}>TP + <span style={{ color: x.k === "PRECISION" ? C.red : C.orange }}>{x.bot.slice(5)}</span></div>
            </div>
          </div>
        ))}
      </div>
      <Pop x={540} y={1395} at={s.cueS(1, "Save") - 4}>
        <Pill color={C.green} size={34}>
          <Bookmark size={34} color={C.green} />
          SAVE THIS CHEAT SHEET
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — THE SETUP: spam filter, 200 emails → caught 30 (TP) · wrongly flagged 20 (FP) · missed 10 (FN) · 140 fine (TN)
export const S2: React.FC = () => {
  const s = useScene("s2");
  const box = (icon: string, n: string, t: string, tag: string, c: string, at: number) => (
    <Side at={at}>
      <div style={{ width: 470, height: 250, boxSizing: "border-box", borderRadius: 26, background: alpha(c, 0.16), border: `4px solid ${c}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ fontSize: 50 }}>{icon}</span><span style={{ fontFamily: F, fontWeight: 800, fontSize: 80, color: c }}>{n}</span></div>
        <Txt size={32}>{t}</Txt>
        <Txt size={26} font="body" color={C.dim}>{tag}</Txt>
      </div>
    </Side>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE SETUP" c={C.yellow} t={<>a <span style={{ color: C.yellow }}>spam filter</span> checks 200 emails 📧</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "grid", gridTemplateColumns: "470px 470px", justifyContent: "center", gap: 26 }}>
        {box("✅", "30", "spam caught", "true positives (TP)", C.green, s.cueS(1, "catches") - 4)}
        {box("⚠️", "20", "good emails flagged", "false positives (FP)", C.red, s.cueS(1, "wrongly") - 4)}
        {box("❌", "10", "spam missed", "false negatives (FN)", C.orange, s.cueS(1, "misses") - 4)}
        {box("📥", "140", "good emails kept", "true negatives (TN)", C.dim, s.cueS(1, "misses") + 20)}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 3 — WHAT EACH ASKS: precision looks at the FLAGGED pile (30 ✓ + 20 ✗); recall looks at the REAL spam (30 ✓ + 10 missed)
export const S3: React.FC = () => {
  const s = useScene("s3");
  const P = s.sent(0).from, R = s.sent(1).from;
  const side = (k: string, c: string, q: React.ReactNode, dots: React.ReactNode, foot: string, at: number) => (
    <Side at={at}>
      <Panel w={480} h={720} color={c} style={{ gap: 18, justifyContent: "flex-start", paddingTop: 30 }}>
        <Txt size={52} color={c} glow>{k}</Txt>
        <Txt size={34} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 420, lineHeight: 1.3 }}>{q}</Txt>
        {dots}
        <Txt size={30} font="body" color={C.dim}>{foot}</Txt>
      </Panel>
    </Side>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHAT EACH ONE ASKS" c={C.green} t={<>same model, <span style={{ color: C.green }}>two questions</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 26 }}>
        {side("PRECISION", PC, <>of everything I <span style={{ color: PC }}>flagged</span>, how many were really spam?</>, <Dots g={30} r={20} at={P + 10} />, "flagged: 30 ✓ + 20 ✗", P - 4)}
        {side("RECALL", RC, <>of all the <span style={{ color: RC }}>real spam</span>, how many did I catch?</>, <Dots g={30} r={0} gr={10} at={R + 10} />, "30 caught + 10 missed", R - 4)}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 4 — CALCULATION ON THE CONFUSION MATRIX: big 2×2 → precision = the "flagged" column (30 + 20 = 50) → 30 ÷ 50 = 0.6
// → recall = the "real spam" row (30 + 10 = 40) → 30 ÷ 40 = 0.75 → both results side by side
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s4");
  const P1 = s.sent(1).from, P2 = s.sent(2).from, R1 = s.sent(3).from, R2 = s.sent(4).from;
  const pOn = ease(frame, [P1 - 4, P1 + 6], [0, 1]) * (1 - ease(frame, [R1 - 6, R1 + 4], [0, 1]));
  const rOn = ease(frame, [R1 - 4, R1 + 6], [0, 1]);
  const anyOn = Math.max(pOn, rOn);
  // cells: [row][col] rows = actual (spam, not spam), cols = predicted (flagged, not flagged)
  const CELLS = [
    [{ n: 30, t: "spam caught ✅", c: C.green }, { n: 10, t: "spam missed ❌", c: C.orange }],
    [{ n: 20, t: "good flagged ⚠️", c: C.red }, { n: 140, t: "good kept 📥", c: C.dim }],
  ];
  const lit = (r: number, c: number) => Math.max(c === 0 ? pOn : 0, r === 0 ? rOn : 0);
  const X0 = 300, Y0 = 470, CW = 330, CH = 190;
  const Frac: React.FC<{ top: number; bot: number; tl: string; bl: string; res: string; c: string; at: number; resAt: number; note: string }> = ({ top, bot, tl, bl, res, c, at, resAt, note }) => {
    const a = ease(frame, [at - 2, at + 8], [0, 1]);
    const b = ease(frame, [resAt - 2, resAt + 8], [0, 1]);
    return (
      <div style={{ opacity: a, display: "flex", alignItems: "center", gap: 34 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}><span style={{ fontFamily: F, fontWeight: 800, fontSize: 80, color: C.green }}>{top}</span><Txt size={28} font="body" color={C.dim}>{tl}</Txt></div>
          <div style={{ width: 380, height: 8, borderRadius: 4, background: C.text, margin: "6px 0" }} />
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}><span style={{ fontFamily: F, fontWeight: 800, fontSize: 80, color: c }}>{bot}</span><Txt size={28} font="body" color={C.dim}>{bl}</Txt></div>
        </div>
        <div style={{ opacity: b, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 120, color: c, textShadow: glowText(c, 0.6) }}>= {res}</span>
          <Txt size={30} font="body">{note}</Txt>
        </div>
      </div>
    );
  };
  const RES = s.cueS(4, "0.75.");
  const done = ease(frame, [Math.max(RES + 80, s.voEnd - 4), Math.max(RES + 90, s.voEnd + 6)], [0, 1]);
  void R2;
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE CALCULATION" c={C.yellow} t={pOn > 0.5 ? <><span style={{ color: PC }}>precision</span>: only the flagged column</> : rOn > 0.5 ? <><span style={{ color: RC }}>recall</span>: only the real-spam row</> : <>the <span style={{ color: C.yellow }}>confusion matrix</span></>} />
      </Pop>
      {/* axis labels */}
      <div style={{ position: "absolute", left: X0, top: Y0 - 70, width: CW * 2, display: "flex" }}>
        <div style={{ width: CW, textAlign: "center", opacity: 1 - 0.6 * rOn }}><Txt size={28} font="body" color={pOn > 0.5 ? PC : C.dim}>flagged as spam</Txt></div>
        <div style={{ width: CW, textAlign: "center", opacity: 0.4 + 0.6 * (1 - anyOn) }}><Txt size={28} font="body" color={C.dim}>not flagged</Txt></div>
      </div>
      <div style={{ position: "absolute", left: X0 - 250, top: Y0, height: CH * 2, display: "flex", flexDirection: "column" }}>
        <div style={{ height: CH, width: 230, display: "flex", alignItems: "center", justifyContent: "flex-end", opacity: 1 - 0.6 * pOn }}><Txt size={28} font="body" color={rOn > 0.5 ? RC : C.dim}>real spam</Txt></div>
        <div style={{ height: CH, width: 230, display: "flex", alignItems: "center", justifyContent: "flex-end", opacity: 0.4 + 0.6 * (1 - anyOn) }}><Txt size={28} font="body" color={C.dim}>real good</Txt></div>
      </div>
      <Pop x={540} y={Y0 + CH} at={2} anchor="left" style={{ position: "absolute", left: X0, top: Y0, transform: "none" }}>
        <div style={{ display: "grid", gridTemplateColumns: `${CW}px ${CW}px`, gap: 0 }}>
          {CELLS.flatMap((row, r) => row.map((cell, c) => {
            const L = lit(r, c);
            const op = 1 - 0.75 * anyOn * (1 - L);
            return (
              <div key={`${r}${c}`} style={{ height: CH - 12, margin: 6, borderRadius: 22, background: alpha(cell.c, 0.12 + 0.2 * L), border: `4px solid ${L > 0.5 ? (pOn > 0.5 ? PC : RC) : alpha(cell.c, 0.6)}`, boxShadow: L > 0.5 ? `0 0 30px ${pOn > 0.5 ? PC : RC}` : undefined, opacity: op, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 84, color: cell.c === C.dim ? C.text : cell.c }}>{cell.n}</span>
                <Txt size={26} font="body">{cell.t}</Txt>
              </div>
            );
          }))}
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, display: "flex", justifyContent: "center", opacity: 1 - done }}>
        {pOn > 0.01 ? <Frac top={30} bot={50} tl="right" bl={`flagged (30 + 20)`} res="0.6" c={PC} at={s.cueS(1, "flagged.") - 4} resAt={s.cueS(2, "0.6.") - 4} note="6 of 10 flags correct" /> : null}
        {rOn > 0.01 ? <Frac top={30} bot={40} tl="caught" bl={`real spam (30 + 10)`} res="0.75" c={RC} at={s.cueS(3, "emails.") - 4} resAt={s.cueS(4, "0.75.") - 4} note="caught 3 of 4 spam" /> : null}
      </div>
      {done > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 930, display: "flex", justifyContent: "center", gap: 30, opacity: done }}>
          {[{ k: "PRECISION", v: "0.6", c: PC }, { k: "RECALL", v: "0.75", c: RC }].map((x) => (
            <Panel key={x.k} w={440} h={240} color={x.c} style={{ gap: 6 }}><Txt size={40} color={x.c}>{x.k}</Txt><Txt size={110} color={x.c} glow>{x.v}</Txt></Panel>
          ))}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 5 — THE RULE: precision ← false alarm costly · recall ← miss costly
export const S5: React.FC = () => {
  const s = useScene("s5");
  const card = (k: string, c: string, icon: string, t: string, at: number) => (
    <Side at={at}>
      <Panel w={480} h={500} color={c} style={{ gap: 20 }}>
        <div style={{ fontSize: 110 }}>{icon}</div>
        <Txt size={34} font="body" color={C.dim}>use</Txt>
        <Txt size={58} color={c} glow>{k}</Txt>
        <Txt size={36} style={{ textAlign: "center", whiteSpace: "normal", width: 420, lineHeight: 1.25 }}>{t}</Txt>
      </Panel>
    </Side>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={260} at={0}>
        <Pill color={C.yellow} size={46} solid>THE RULE</Pill>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center", gap: 26 }}>
        {card("PRECISION", PC, "🚨", "when a false alarm is costly", s.sent(1).from - 4)}
        {card("RECALL", RC, "😱", "when missing one is costly", s.cueS(1, "recall") - 4)}
      </div>
    </AbsoluteFill>
  );
};

// SCENES 6 & 7 — FIVE EXAMPLES EACH: one card per sentence
const ExList: React.FC<{ id: `s${number}`; k: string; c: string; why: string; ex: typeof PEX }> = ({ id, k, c, why, ex }) => {
  const frame = useCurrentFrame();
  const s = useScene(id);
  const cur = ex.reduce((a, _, i) => (frame >= s.sent(i).from - 4 ? i : a), -1);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag={`5 EXAMPLES · ${k}`} c={c} t={<>when <span style={{ color: c }}>{why}</span></>} />
      </Pop>
      {ex.map((e, i) => (
        <Pop key={e.t} x={540} y={430 + i * 160} at={s.sent(i).from - 4}>
          <div style={{ width: 1000, height: 140, boxSizing: "border-box", borderRadius: 24, background: i === cur ? alpha(c, 0.2) : "rgba(14,24,64,0.85)", border: `4px solid ${i === cur ? c : alpha(c, 0.35)}`, display: "flex", alignItems: "center", gap: 24, padding: "0 28px", transform: `scale(${i === cur ? 1.02 : 0.98})` }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 40, color: C.ink }}>{i + 1}</div>
            <span style={{ fontSize: 60 }}>{e.i}</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Txt size={42}>{e.t}</Txt>
              <Txt size={28} font="body" color={C.dim}>{e.d}</Txt>
            </div>
          </div>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};
export const S6: React.FC = () => <ExList id="s6" k="PRECISION" c={PC} why="false alarms hurt" ex={PEX} />;
export const S7: React.FC = () => <ExList id="s7" k="RECALL" c={RC} why="misses hurt" ex={REX} />;

// SCENE 8 — TRADE-OFF: a strictness slider → precision ↑, recall ↓ → F1 balances
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const ST = s.cueS(0, "stricter,");
  const k = ease(frame, [ST, ST + 40], [0, 1]);
  const p = 0.6 + 0.3 * k, r = 0.75 - 0.4 * k;
  const bar = (l: string, v: number, c: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ width: 230, fontFamily: F, fontWeight: 800, fontSize: 42, color: c }}>{l}</div>
      <div style={{ width: 560, height: 56, borderRadius: 14, background: alpha(C.text, 0.1), overflow: "hidden" }}><div style={{ width: `${v * 100}%`, height: "100%", background: c }} /></div>
      <Txt size={44}>{v.toFixed(2)}</Txt>
    </div>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE TRADE-OFF" c={C.violet} t={<>you can't <span style={{ color: C.violet }}>max out both</span></>} />
      </Pop>
      <Pop x={540} y={480} at={ST - 6}>
        <div style={{ width: 900, display: "flex", flexDirection: "column", gap: 12 }}>
          <Txt size={32} font="body" color={C.dim}>model strictness →</Txt>
          <div style={{ position: "relative", height: 24, borderRadius: 12, background: `linear-gradient(90deg, ${C.green}, ${C.red})` }}>
            <div style={{ position: "absolute", left: `${20 + 60 * k}%`, top: -18, width: 60, height: 60, marginLeft: -30, borderRadius: 30, background: C.text, boxShadow: "0 0 18px #fff" }} />
          </div>
        </div>
      </Pop>
      <Pop x={540} y={770} at={ST}>
        <Panel w={1000} h={300} color={C.violet} style={{ gap: 30 }}>
          {bar("precision", p, PC)}
          {bar("recall", r, RC)}
        </Panel>
      </Pop>
      <Pop x={540} y={1060} at={s.sent(1).from - 4}>
        <Pill color={C.green} size={42} solid>BOTH MATTER? USE THE F1 SCORE ⚖️</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — THE PERFECT ANSWER (save)
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const R = [
    { k: "PRECISION", t: "how many of my positive predictions were right", c: PC, w: "Precision" },
    { k: "RECALL", t: "how many of the real positives I caught", c: RC, w: "Recall" },
    { k: "PICK", t: "false alarms costly → precision · misses costly → recall", c: C.yellow, w: "pick" },
    { k: "F1", t: "when both matter", c: C.green, w: "F1." },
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

// SCENE 10 — QUIZ: weapons at airports → recall + END CARD
const OPTS = [{ l: "Precision", c: PC }, { l: "Recall", c: RC }, { l: "Accuracy", c: C.green }, { l: "Neither", c: C.violet }];
export const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s10");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "recall?");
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
              <Txt size={48}>🛂 detecting weapons at airports</Txt>
              <Txt size={46}>precision or recall?</Txt>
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
          chips={[{ l: "Precision", c: PC }, { l: "Recall", c: RC }]} />
      ) : null}
    </AbsoluteFill>
  );
};
