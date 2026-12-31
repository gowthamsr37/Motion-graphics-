// Build a Fraud Detector With Me · Ep 01 / 12: "Meet the data" (PaySim, 6,362,620 transactions).
// Same case-file thriller look as the 3 A.M. heist reel, plus a Jupyter-style code cell that types the real code
// and prints the real outputs (numbers computed with pandas on the actual PaySim CSV).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ease } from "./components/Motion";
import { theme } from "./theme";
import { sceneRange, sceneTiming, SceneId, totalFrames } from "./timing";
import { F, Glitch, Grain, K, Letterbox, Room, Stamp, Subs } from "./Heist";

const EO = theme.ease.out;
const EI = theme.ease.in;
const useAbs = () => {
  const { fps } = useVideoConfig();
  return (id: SceneId) => {
    const base = sceneRange(fps, id).from;
    const t = sceneTiming(fps, id);
    return {
      base,
      end: base + t.duration,
      sent: (i: number) => ({ from: base + t.sent(i).from, to: base + t.sent(i).to }),
      cue: (tok: string, nth = 0) => base + t.cue(tok, nth),
      cueS: (i: number, tok: string, nth = 0) => base + t.cueS(i, tok, nth),
    };
  };
};
const Title: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 96, color = K.white }) => (
  <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: size, lineHeight: 1.04, color, textTransform: "uppercase", textAlign: "center", whiteSpace: "nowrap", textShadow: "0 6px 30px rgba(0,0,0,0.9)" }}>{children}</div>
);
const Tag: React.FC<{ children: React.ReactNode; color?: string; solid?: boolean; size?: number }> = ({ children, color = K.red, solid, size = 30 }) => (
  <div style={{ display: "inline-block", fontFamily: F.mono, fontWeight: 700, fontSize: size, letterSpacing: "0.12em", padding: "8px 20px", border: `3px solid ${color}`, color: solid ? "#000" : color, background: solid ? color : "rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{children}</div>
);
const In: React.FC<{ at: number; out?: number; x: number; y: number; dy?: number; s0?: number; children: React.ReactNode }> = ({ at, out, x, y, dy = 30, s0 = 1, children }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at, at + 12], [0, 1], EO);
  const o = out === undefined ? 0 : ease(frame, [out, out + 8], [0, 1], EI);
  if (p <= 0 || o >= 1) return null;
  return <div style={{ position: "absolute", left: x, top: y, opacity: p * (1 - o), transform: `translate(-50%,-50%) translateY(${(1 - p) * dy}px) scale(${s0 + (1 - s0) * p})` }}>{children}</div>;
};
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const Count: React.FC<{ at: number; to: number; dur?: number }> = ({ at, to, dur = 24 }) => {
  const frame = useCurrentFrame();
  return <>{fmt(to * ease(frame, [at, at + dur], [0, 1], EO))}</>;
};

// ---------- the code cell ----------
const HL: React.FC<{ s: string }> = ({ s }) => {
  const re = /("[^"]*"?)|(\b(?:import|as)\b)|(\b\d[\d.,]*\b)|([A-Za-z_]\w*(?=\())|(#.*$)/g;
  const out: React.ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(<span key={k++}>{s.slice(last, m.index)}</span>);
    const c = m[1] ? K.amber : m[2] ? "#C792EA" : m[3] ? "#F78C6C" : m[4] ? K.cool : K.dim;
    out.push(<span key={k++} style={{ color: c }}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(<span key={k++}>{s.slice(last)}</span>);
  return <>{out}</>;
};
type Line = { t: string; at: number; p?: string };
const Cell: React.FC<{ y: number; lines: Line[]; out?: { at: number; lines: string[]; color?: string }; size?: number; enter?: number }> = ({ y, lines, out, size = 34, enter }) => {
  const frame = useCurrentFrame();
  const e = enter ?? lines[0].at - 8;
  const p = ease(frame, [e, e + 10], [0, 1], EO);
  if (p <= 0) return null;
  const lh = size * 1.45;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, background: "#0B0D12", border: "2px solid #262A33", borderRadius: 18, boxShadow: "0 30px 80px rgba(0,0,0,0.85)", overflow: "hidden" }}>
      <div style={{ height: 46, background: "#151821", display: "flex", alignItems: "center", gap: 12, padding: "0 20px" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
        <div style={{ marginLeft: 14, fontFamily: F.mono, fontWeight: 500, fontSize: 22, color: K.dim }}>fraud_detector.ipynb</div>
      </div>
      <div style={{ padding: "18px 26px 22px", fontFamily: F.mono, fontWeight: 500, fontSize: size, color: K.white }}>
        {lines.map((l, i) => {
          const n = Math.max(0, Math.floor((frame - l.at) * 1.6));
          if (frame < l.at - 4) return <div key={i} style={{ height: lh }} />;
          const typing = n < l.t.length;
          return (
            <div key={i} style={{ height: lh, whiteSpace: "pre", display: "flex" }}>
              <span style={{ color: "#5C8DFF", width: size * 5.2, flexShrink: 0 }}>{l.p ?? ""}</span>
              <span><HL s={l.t.slice(0, n)} />{typing && Math.floor(frame / 8) % 2 === 0 && <span style={{ color: K.white }}>▌</span>}</span>
            </div>
          );
        })}
        {out && frame >= out.at && (
          <div style={{ opacity: ease(frame, [out.at, out.at + 6], [0, 1]) }}>
            {out.lines.map((o, i) => (
              <div key={i} style={{ height: lh, whiteSpace: "pre", display: "flex", opacity: ease(frame, [out.at + i * 3, out.at + i * 3 + 4], [0, 1]) }}>
                <span style={{ color: K.red, width: size * 5.2, flexShrink: 0 }}>{i === 0 ? "Out:" : ""}</span>
                <span style={{ color: out.color ?? K.white, fontWeight: 700 }}>{o}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ---------- s1: hook + title card from frame 0 ----------
const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s1");
  const c2 = A.sent(1).from - 2, c3 = A.cue("16.") - 4, c4 = A.sent(3).from;
  return (
    <AbsoluteFill>
      <Room glow={K.red} heat={0.25} />
      <div style={{ position: "absolute", left: 540, top: 230, transform: "translate(-50%,-50%)" }}><Tag color={K.red} solid>BUILD A FRAUD DETECTOR · EP 01 / 12</Tag></div>
      <div style={{ position: "absolute", left: 540, top: 340, transform: `translate(-50%,-50%) scale(${interpolate(ease(frame, [0, 14], [0, 1], EO), [0, 1], [1.15, 1])})` }}><Title size={110}>Meet the <span style={{ color: K.red }}>data</span></Title></div>
      <In at={2} x={540} y={630}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 150, color: K.white, lineHeight: 1 }}><Count at={2} to={6362620} dur={30} /></div>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 32, color: K.dim, letterSpacing: "0.18em" }}>TRANSACTIONS</div>
        </div>
      </In>
      <In at={c2} x={540} y={900}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 130, color: K.red, lineHeight: 1, textShadow: `0 0 40px ${K.red}88` }}><Count at={c2} to={8213} dur={20} /></div>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 32, color: K.red, letterSpacing: "0.18em" }}>ARE FRAUD</div>
        </div>
      </In>
      <In at={c3 - 20} x={540} y={1130}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: K.white, textAlign: "right", lineHeight: 1.3 }}>CAUGHT BY THE<br />BANK'S SYSTEM:</div>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 140, color: K.amber, lineHeight: 1, opacity: frame >= c3 ? 1 : 0.15 }}>{frame >= c3 ? "16" : "?"}</div>
        </div>
      </In>
      {[["pandas", K.cool], ["scikit-learn", K.amber], ["XGBoost", K.ok], ["Streamlit", K.red]].map(([t, c], i) => (
        <In key={t} at={c4 + 10 + i * 6} x={180 + i * 240} y={1330}><Tag color={c} size={26}>{t}</Tag></In>
      ))}
    </AbsoluteFill>
  );
};

// ---------- s2: the 12-episode roadmap ----------
const EPS = ["Meet the data", "Follow the thief", "Where frauds hide", "Features that snitch", "The accuracy trap", "Fix the imbalance", "3 models face off", "Metrics that matter", "Draw the line", "Why was I blocked?", "No labels needed", "Ship the app"];
const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s2");
  const s1 = A.sent(1), today = A.sent(2).from;
  return (
    <AbsoluteFill>
      <Room glow={K.cool} heat={0.1} />
      <In at={A.base + 2} x={540} y={230}><Tag color={K.cool}>THE CASE PLAN</Tag></In>
      <In at={A.base + 6} x={540} y={330}><Title size={88}>12 episodes</Title></In>
      {EPS.map((e, i) => {
        const at = i === 0 ? A.base + 10 : s1.from + ((s1.to - s1.from) * (i - 1)) / 11;
        const c = i % 3, r = Math.floor(i / 3);
        const p = ease(frame, [at, at + 10], [0, 1], EO);
        const hot = i === 0 && frame >= today;
        const pulse = hot ? 1 + 0.04 * Math.sin((frame - today) / 4) : 1;
        return (
          <div key={e} style={{ position: "absolute", left: 70 + c * 320, top: 440 + r * 230, width: 300, height: 205, opacity: 0.15 + 0.85 * p, transform: `scale(${(0.9 + 0.1 * p) * pulse})`, border: `3px solid ${hot ? K.red : i === 11 ? K.ok : "#3A3530"}`, background: hot ? "rgba(60,0,6,0.85)" : "rgba(18,16,14,0.92)", padding: "18px 20px", boxShadow: hot ? `0 0 40px ${K.red}88` : "none" }}>
            <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: hot ? K.red : K.dim, letterSpacing: "0.1em" }}>EP {String(i + 1).padStart(2, "0")}</div>
            <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 40, color: K.white, textTransform: "uppercase", lineHeight: 1.08, marginTop: 12 }}>{e}</div>
            {hot && <div style={{ position: "absolute", right: 14, bottom: 12, fontFamily: F.mono, fontWeight: 700, fontSize: 22, color: K.red }}>TODAY ●</div>}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- s3: the dataset ----------
const LEDGER = Array.from({ length: 40 }, (_, i) => {
  const t = ["PAYMENT", "CASH_OUT", "CASH_IN", "TRANSFER", "PAYMENT", "CASH_OUT", "DEBIT"][(i * 5) % 7];
  return `${String(1 + Math.floor(i / 6)).padStart(3, " ")}  ${t.padEnd(9, " ")} ${((i * 7919) % 90000 + 120).toFixed(2).padStart(9, " ")}  C${(1000000000 + i * 48271 * 977).toString().slice(0, 9)}`;
});
const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s3");
  const scroll = (frame - A.base) * 2.2;
  const facts: [string, string, number][] = [
    ["WHAT", "Simulated mobile-money payments", A.cue("simulation") - 4],
    ["BUILT FROM", "1 month of real transaction logs", A.cue("month") - 6],
    ["1 ROW", "= 1 transaction", A.cue("Each") - 4],
    ["SIZE", "6.3 million rows · 493 MB", A.cue("Each") + 12],
  ];
  return (
    <AbsoluteFill>
      <Room glow={K.amber} heat={0.1} />
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", opacity: 0.1, fontFamily: F.mono, fontSize: 28, color: K.cool, whiteSpace: "pre", lineHeight: "44px" }}>
        <div style={{ transform: `translateY(${-(scroll % 880)}px)`, padding: "120px 60px" }}>{[...LEDGER, ...LEDGER].map((l, i) => <div key={i} style={{ color: l.includes("TRANSFER") ? K.red : undefined }}>{l}</div>)}</div>
      </div>
      <In at={A.base + 2} x={540} y={250}><Tag color={K.amber}>EXHIBIT A · THE EVIDENCE</Tag></In>
      <In at={A.base + 4} x={540} y={420} s0={0.85}>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <svg width={130} height={160} viewBox="0 0 130 160"><path d="M10 5h80l30 30v120H10z" fill="#1B1814" stroke={K.amber} strokeWidth={5} /><path d="M90 5v30h30" fill="none" stroke={K.amber} strokeWidth={5} /><text x={65} y={110} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={K.amber}>CSV</text></svg>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 120, color: K.white }}>PaySim</div>
        </div>
      </In>
      <div style={{ position: "absolute", left: 90, right: 90, top: 600 }}>
        {facts.map(([k, v, at]) => (
          <div key={k} style={{ display: "flex", alignItems: "baseline", gap: 24, padding: "26px 30px", marginBottom: 18, background: "#0C0A08", borderLeft: `8px solid ${K.amber}`, opacity: ease(frame, [at, at + 10], [0, 1]), transform: `translateX(${(1 - ease(frame, [at, at + 12], [0, 1], EO)) * -60}px)` }}>
            <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.amber, width: 190, flexShrink: 0, letterSpacing: "0.08em" }}>{k}</div>
            <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 38, color: K.white }}>{v}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- s4: load it ----------
const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s4");
  const SH = A.cue("df.shape") - 4, ROWS = A.cue("6,362,620") - 4, COLS = A.cue("11") - 4, XL = A.cue("Excel") - 6;
  const g = ease(frame, [XL, XL + 14], [0, 1], EO);
  const GX = 150, GY = 830, CW = 70, RH = 38;
  return (
    <AbsoluteFill>
      <Room glow={K.cool} heat={0.05} />
      <Cell y={200} enter={A.base} lines={[
        { p: "In [1]:", t: "import pandas as pd", at: A.base + 10 },
        { p: "", t: 'df = pd.read_csv("paysim.csv")', at: A.cue("read") - 2 },
        { p: "In [2]:", t: "df.shape", at: SH },
      ]} out={{ at: ROWS, lines: ["(6362620, 11)"], color: K.amber }} />
      {g > 0 && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: g }}>
          {Array.from({ length: 11 }, (_, c) => <rect key={c} x={GX + c * CW} y={GY} width={CW - 4} height={RH} fill={frame >= COLS ? "#2A3F55" : "#1E2430"} stroke={frame >= COLS ? K.cool : "#333"} strokeWidth={2} />)}
          {Array.from({ length: 12 }, (_, r) => Array.from({ length: 11 }, (_, c) => (
            <rect key={`${r}-${c}`} x={GX + c * CW} y={GY + (r + 1) * RH} width={CW - 4} height={RH - 4} fill="#14171D" stroke="#262A33" strokeWidth={1.5} opacity={ease(frame, [XL + r * 1.5, XL + r * 1.5 + 6], [0, 1]) * (1 - r / 16)} />
          )))}
          {frame >= ROWS && <>
            <line x1={GX - 40} x2={GX - 40} y1={GY + RH} y2={GY + RH + (13 * RH - RH) * ease(frame, [ROWS, ROWS + 16], [0, 1], EO)} stroke={K.amber} strokeWidth={6} />
            <path d={`M${GX - 54} ${GY + 13 * RH - 16} L${GX - 40} ${GY + 13 * RH + 4} L${GX - 26} ${GY + 13 * RH - 16}`} fill="none" stroke={K.amber} strokeWidth={6} opacity={ease(frame, [ROWS + 14, ROWS + 18], [0, 1])} />
          </>}
          {frame >= COLS && <line x1={GX} x2={GX + (11 * CW - 4) * ease(frame, [COLS, COLS + 14], [0, 1], EO)} y1={GY - 30} y2={GY - 30} stroke={K.cool} strokeWidth={6} />}
        </svg>
      )}
      <In at={XL} x={540} y={760}><div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 34, color: K.dim, whiteSpace: "nowrap" }}>a DataFrame = a giant Excel sheet in Python</div></In>
      <In at={ROWS + 8} x={300} y={1395}><div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 64, color: K.amber, whiteSpace: "nowrap" }}>6,362,620 ROWS</div></In>
      <In at={COLS + 4} x={800} y={1395}><div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 64, color: K.cool, whiteSpace: "nowrap" }}>11 COLUMNS</div></In>
    </AbsoluteFill>
  );
};

// ---------- s5: the columns, then row 2 ----------
const COLS5 = [
  { k: "step", w: 80 }, { k: "type", w: 165 }, { k: "amount", w: 150 }, { k: "nameOrig", w: 150 }, { k: "oldbal", w: 140 }, { k: "newbal", w: 140 }, { k: "isFraud", w: 125 },
];
const ROWS5 = [
  ["1", "PAYMENT", "9839.64", "C12310…", "170136.0", "160296.36", "0"],
  ["1", "PAYMENT", "1864.28", "C16665…", "21249.0", "19384.72", "0"],
  ["1", "TRANSFER", "181.00", "C13054…", "181.0", "0.00", "1"],
  ["1", "CASH_OUT", "181.00", "C84008…", "181.0", "0.00", "1"],
  ["1", "PAYMENT", "11668.14", "C20485…", "41554.0", "29885.86", "0"],
];
const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s5");
  const tStep = A.cue("step") - 4, tType = A.cue("type") - 4, tAmt = A.cue("amount") - 4, tOrig = A.cue("nameOrig") - 4, tDest = A.cue("nameDest") - 4, tFr = A.cue("isFraud") - 4;
  const tRow = A.sent(5).from - 4, tTook = A.sent(6).from - 2;
  const focus = frame >= tRow ? -2 : frame >= tFr ? 6 : frame >= tDest ? -3 : frame >= tOrig ? 3 : frame >= tAmt ? 2 : frame >= tType ? 1 : frame >= tStep ? 0 : -1;
  const lit = (c: number) => focus === c || (focus === 3 && (c === 4 || c === 5));
  const EXPL: Record<number, [string, string, string]> = {
    0: ["step", "the hour of the month (1 → 743)", K.cool],
    1: ["type", "PAYMENT · TRANSFER · CASH_OUT · CASH_IN · DEBIT", K.cool],
    2: ["amount", "how much money moved", K.cool],
    3: ["nameOrig + balances", "the sender: money before → after", K.cool],
    [-3]: ["nameDest + balances", "the receiver (3 more columns off-screen)", K.cool],
    6: ["isFraud  ← THE LABEL", "1 = fraud · 0 = genuine · what we predict", K.red],
  };
  const ex = EXPL[focus];
  const TX = 60, TY = 420, RH = 70;
  const drop = ease(frame, [tRow + 20, tRow + 44], [0, 1], EO);
  return (
    <AbsoluteFill>
      <Room glow={focus === 6 || focus === -2 ? K.red : K.cool} heat={focus === -2 ? 0.25 : 0.05} />
      <Cell y={190} enter={A.base} size={32} lines={[{ p: "In [3]:", t: "df.head()", at: A.base + 6 }]} />
      <div style={{ position: "absolute", left: TX, top: TY, fontFamily: F.mono, fontSize: 25, opacity: ease(frame, [A.base + 16, A.base + 26], [0, 1]) }}>
        <div style={{ display: "flex", height: RH, alignItems: "center", borderBottom: `2px solid ${K.dim}` }}>
          {COLS5.map((c, i) => <div key={c.k} style={{ width: c.w, fontWeight: 700, color: lit(i) ? "#000" : K.dim, background: lit(i) ? (i === 6 ? K.red : K.cool) : "transparent", height: RH, display: "flex", alignItems: "center", justifyContent: "center", transition: "none" }}>{c.k}</div>)}
        </div>
        {ROWS5.map((r, ri) => {
          const hot = ri === 2 && frame >= tRow;
          return (
            <div key={ri} style={{ display: "flex", height: RH, alignItems: "center", borderBottom: "1px solid #2A2620", background: hot ? "rgba(255,42,58,0.16)" : "transparent", outline: hot ? `4px solid ${K.red}` : "none", opacity: frame >= tRow && !hot ? 0.35 : ease(frame, [A.base + 20 + ri * 3, A.base + 28 + ri * 3], [0, 1]) }}>
              {r.map((v, ci) => {
                const fr = ci === 6 && v === "1";
                return <div key={ci} style={{ width: COLS5[ci].w, textAlign: "center", fontWeight: fr || (hot && ci >= 4) ? 700 : 500, color: fr ? K.red : lit(ci) ? K.white : "#B8B2A8", background: lit(ci) ? "rgba(127,212,255,0.10)" : "transparent", height: RH, lineHeight: `${RH}px` }}>{v}</div>;
              })}
            </div>
          );
        })}
      </div>
      {ex && (
        <div key={focus} style={{ position: "absolute", left: 80, right: 80, top: 920, padding: "30px 36px", background: "rgba(10,10,12,0.92)", borderLeft: `10px solid ${ex[2]}`, opacity: ease(frame, [[tStep, tType, tAmt, tOrig, tDest, tFr][[0, 1, 2, 3, -3, 6].indexOf(focus)], [tStep, tType, tAmt, tOrig, tDest, tFr][[0, 1, 2, 3, -3, 6].indexOf(focus)] + 8], [0, 1]) }}>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 46, color: ex[2] }}>{ex[0]}</div>
          <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 36, color: K.white, marginTop: 12 }}>{ex[1]}</div>
        </div>
      )}
      {frame >= tRow && (
        <div style={{ position: "absolute", left: 80, right: 80, top: 920, display: "flex", alignItems: "center", justifyContent: "center", gap: 30, opacity: ease(frame, [tRow + 6, tRow + 16], [0, 1]) }}>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 40, color: K.dim }}>SENDER BALANCE</div>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 96, color: drop >= 1 ? K.red : K.white, minWidth: 260, textAlign: "center" }}>{(181 * (1 - drop)).toFixed(0)}</div>
        </div>
      )}
      {frame >= tRow && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <rect x={80} y={1060} width={920} height={40} fill="#1A1A1E" stroke="#333" strokeWidth={2} />
          <rect x={80} y={1060} width={920 * (1 - drop)} height={40} fill={K.ok} opacity={0.85} />
        </svg>
      )}
      <Stamp at={tTook} x={540} y={1250} text="DRAINED TO 0" size={86} rot={-6} />
    </AbsoluteFill>
  );
};

// ---------- s6: missing values ----------
const ALLCOLS = ["step", "type", "amount", "nameOrig", "oldbalanceOrg", "newbalanceOrig", "nameDest", "oldbalanceDest", "newbalanceDest", "isFraud", "isFlaggedFraud"];
const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s6");
  const OUT = A.sent(1).from - 8, ZERO = A.sent(1).from;
  return (
    <AbsoluteFill>
      <Room glow={K.ok} heat={0.05} />
      <Cell y={200} enter={A.base} size={32} lines={[{ p: "In [4]:", t: "df.isnull().sum()", at: A.cue("df.isnull().sum()") - 6 }]} />
      <div style={{ position: "absolute", left: 120, top: 420, fontFamily: F.mono, fontSize: 32 }}>
        {ALLCOLS.map((c, i) => (
          <div key={c} style={{ display: "flex", width: 520, height: 62, alignItems: "center", borderBottom: "1px solid #222", opacity: ease(frame, [OUT + i * 2, OUT + i * 2 + 5], [0, 1]) }}>
            <span style={{ flex: 1, color: K.white }}>{c}</span>
            <span style={{ color: K.ok, fontWeight: 700 }}>0</span>
          </div>
        ))}
      </div>
      <In at={ZERO + 6} x={850} y={760} s0={1.4}>
        <div style={{ textAlign: "center" }}>
          <svg width={200} height={200} viewBox="0 0 100 100"><circle cx={50} cy={50} r={44} fill="none" stroke={K.ok} strokeWidth={7} /><path d="M28 52 L44 67 L73 36" fill="none" stroke={K.ok} strokeWidth={9} strokeLinecap="round" strokeDasharray={80} strokeDashoffset={80 * (1 - ease(frame, [ZERO + 10, ZERO + 22], [0, 1]))} /></svg>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 64, color: K.ok, lineHeight: 1.05 }}>0<br />MISSING</div>
        </div>
      </In>
      <In at={A.sent(2).from} x={540} y={1240}><div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 36, color: K.amber, whiteSpace: "nowrap" }}>⚠ real bank data is never this clean</div></In>
    </AbsoluteFill>
  );
};

// ---------- s7: class imbalance ----------
const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s7");
  const CODE = A.cue("value_counts()") - 6, OUT = A.sent(1).from - 2, PCT = A.cue("0.13%.") - 4, DOTS = A.sent(3).from - 4, IMB = A.cue("imbalance.") - 4;
  const bar = ease(frame, [OUT + 10, OUT + 30], [0, 1], EO);
  return (
    <AbsoluteFill>
      <Room glow={K.red} heat={0.12} />
      <Cell y={180} enter={A.base} size={30} lines={[{ p: "In [5]:", t: "df.isFraud.value_counts()", at: CODE }]} out={{ at: OUT, lines: ["0    6354407", "1       8213"] }} />
      {bar > 0 && (
        <div style={{ position: "absolute", left: 80, right: 80, top: 520 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 16 }}>
            <div style={{ width: 160, fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.cool }}>GENUINE</div>
            <div style={{ flex: 1, height: 44 }}><div style={{ width: `${bar * 100}%`, height: 44, background: K.cool }} /></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 160, fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.red }}>FRAUD</div>
            <div style={{ flex: 1, height: 44, position: "relative" }}><div style={{ width: Math.max(3, bar * 0.0013 * 740), height: 44, background: K.red, boxShadow: `0 0 16px ${K.red}` }} /><span style={{ position: "absolute", left: 24, top: 4, fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: K.red }}>← barely visible</span></div>
          </div>
        </div>
      )}
      <In at={PCT} x={540} y={760} s0={1.3}><div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 110, color: K.red, textShadow: `0 0 40px ${K.red}77`, whiteSpace: "nowrap" }}>0.13% FRAUD</div></In>
      {frame >= DOTS && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: 775 }, (_, i) => {
            const c = i % 31, r = Math.floor(i / 31);
            const at = DOTS + (c + r) * 0.35;
            if (frame < at) return null;
            const f = i === 412;
            return <circle key={i} cx={135 + c * 27} cy={880 + r * 21} r={f ? 11 + Math.sin(frame / 3) * 2 : 7} fill={f ? K.red : "rgba(127,212,255,0.5)"} style={f ? { filter: `drop-shadow(0 0 10px ${K.red})` } : undefined} />;
          })}
        </svg>
      )}
      <In at={DOTS + 20} x={540} y={1430}><div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: K.white, whiteSpace: "nowrap" }}>775 transactions · <span style={{ color: K.red }}>1 fraud</span></div></In>
      <Stamp at={IMB} x={540} y={1130} text="CLASS IMBALANCE" size={84} rot={-7} />
    </AbsoluteFill>
  );
};

// ---------- s8: fraud by type ----------
const TYPES: [string, number, number][] = [["PAYMENT", 0, 2151495], ["CASH_IN", 0, 1399284], ["DEBIT", 0, 41432], ["TRANSFER", 4097, 532909], ["CASH_OUT", 4116, 2237500]];
const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s8");
  const CODE = A.cue("group") - 4;
  const tz = [A.cue("Payment:") - 4, A.cue("Cash", 0) - 4, A.cue("Debit:") - 4, A.cue("Transfer:") - 4, A.cue("out:") - 4];
  const FLOW = A.sent(3).from;
  const fl = (frame - FLOW - 20) / 60;
  return (
    <AbsoluteFill>
      <Room glow={K.amber} heat={0.1} />
      <Cell y={180} enter={A.base} size={28} lines={[{ p: "In [6]:", t: 'df.groupby("type").isFraud.sum()', at: CODE }]} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 400 }}>
        {TYPES.map(([t, n], i) => {
          const p = ease(frame, [tz[i], tz[i] + 16], [0, 1], EO);
          const hot = n > 0;
          return (
            <div key={t} style={{ display: "flex", alignItems: "center", height: 92, opacity: 0.25 + 0.75 * ease(frame, [tz[i], tz[i] + 6], [0, 1]) }}>
              <div style={{ width: 230, fontFamily: F.mono, fontWeight: 700, fontSize: 32, color: hot ? K.red : K.dim }}>{t}</div>
              <div style={{ flex: 1, position: "relative", height: 54 }}>
                <div style={{ width: `${(n / 4116) * 82 * p}%`, height: 54, background: hot ? K.red : "#444", boxShadow: hot ? `0 0 20px ${K.red}77` : "none" }} />
                <span style={{ position: "absolute", left: hot ? `${(n / 4116) * 82 * p + 2}%` : 6, top: 6, fontFamily: F.mono, fontWeight: 700, fontSize: 36, color: hot ? K.white : K.dim }}>{fmt(n * p)}</span>
              </div>
            </div>
          );
        })}
      </div>
      {frame >= FLOW && (
        <div style={{ position: "absolute", left: 50, right: 50, top: 950, opacity: ease(frame, [FLOW, FLOW + 12], [0, 1]) }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {[["VICTIM", K.cool], ["MULE A/C", K.amber], ["CASH", K.red]].map(([t, c], i) => (
              <React.Fragment key={t}>
                <div style={{ width: 230, padding: "26px 0", textAlign: "center", border: `4px solid ${c}`, background: "rgba(0,0,0,0.7)", fontFamily: F.title, fontWeight: 700, fontSize: 42, color: c }}>{t}</div>
                {i < 2 && (
                  <div style={{ flex: 1, textAlign: "center", position: "relative" }}>
                    <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: K.white, marginBottom: 6 }}>{i === 0 ? "TRANSFER" : "CASH_OUT"}</div>
                    <svg width="100%" height={30} viewBox="0 0 100 30" preserveAspectRatio="none"><line x1={4} x2={92} y1={15} y2={15} stroke={K.white} strokeWidth={3} /><path d="M86 6 L96 15 L86 24" fill="none" stroke={K.white} strokeWidth={3} /></svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          {fl > 0 && fl < 2 && <div style={{ position: "absolute", top: 40, left: `${8 + Math.min(1, fl / 2) * 80}%`, width: 34, height: 34, borderRadius: 17, background: K.amber, boxShadow: `0 0 24px ${K.amber}` }} />}
          <div style={{ marginTop: 40, textAlign: "center", fontFamily: F.title, fontWeight: 700, fontSize: 48, color: K.white, textTransform: "uppercase", whiteSpace: "nowrap" }}>100% of frauds: <span style={{ color: K.red }}>transfer → cash out</span></div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- s9: the old rule ----------
const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s9");
  const RULE = A.cue("flags") - 6, CAUGHT = A.cue("16.") - 4, GOAL = A.sent(2).from;
  const bar = ease(frame, [CAUGHT + 6, CAUGHT + 30], [0, 1], EO);
  return (
    <AbsoluteFill>
      <Room glow={K.amber} heat={0.15} />
      <In at={A.base + 2} x={540} y={230}><Tag color={K.amber}>THE OLD SYSTEM · isFlaggedFraud</Tag></In>
      <In at={RULE} x={540} y={470} s0={0.9}>
        <div style={{ width: 860, padding: "34px 40px", background: "#0B0D12", border: `3px solid ${K.amber}`, fontFamily: F.mono, fontWeight: 700, fontSize: 44, color: K.white, lineHeight: 1.55 }}>
          <div><span style={{ color: "#C792EA" }}>IF</span> type == <span style={{ color: K.amber }}>"TRANSFER"</span></div>
          <div><span style={{ color: "#C792EA" }}>AND</span> amount &gt; <span style={{ color: "#F78C6C" }}>2,00,000</span></div>
          <div><span style={{ color: "#C792EA" }}>THEN</span> <span style={{ color: K.red }}>FLAG</span></div>
        </div>
      </In>
      <In at={CAUGHT - 24} x={540} y={850}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 24, whiteSpace: "nowrap" }}>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 200, color: frame >= CAUGHT ? K.amber : "#333", lineHeight: 1 }}>{frame >= CAUGHT ? "16" : "?"}</div>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 80, color: K.dim }}>/ 8,213</div>
        </div>
      </In>
      <In at={CAUGHT + 4} x={540} y={1010}><div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 32, color: K.white }}>frauds caught</div></In>
      {frame >= CAUGHT && (
        <div style={{ position: "absolute", left: 90, right: 90, top: 1070 }}>
          <div style={{ height: 48, background: "rgba(255,42,58,0.25)", border: `2px solid ${K.red}`, position: "relative" }}>
            <div style={{ width: `${0.195 * bar}%`, minWidth: 4, height: "100%", background: K.amber }} />
            <span style={{ position: "absolute", right: 16, top: 6, fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: K.red }}>8,197 MISSED</span>
          </div>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: K.amber, marginTop: 10 }}>0.2% caught</div>
        </div>
      )}
      <Stamp at={GOAL + 14} x={540} y={1330} text="GOAL: BEAT 16" size={100} rot={-6} />
    </AbsoluteFill>
  );
};

// ---------- s10: quiz, teaser, CTA ----------
const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s10");
  const OPT = ["A", "B", "C", "D"].map((l) => A.cue(`${l}:`) - 4);
  const NEXT = A.sent(1).from - 4, CTA = A.sent(2).from - 4, FOL = A.cue("follow") - 4;
  const tap = ease(frame, [FOL + 10, FOL + 16], [0, 1]);
  return (
    <AbsoluteFill>
      <Room glow={K.red} heat={0.2} />
      <In at={A.base + 2} out={NEXT} x={540} y={240}><Tag color={K.amber} solid>QUIZ</Tag></In>
      <In at={A.base + 6} out={NEXT} x={540} y={400}>
        <div style={{ textAlign: "center", fontFamily: F.title, fontWeight: 700, fontSize: 64, color: K.white, textTransform: "uppercase", lineHeight: 1.1, whiteSpace: "nowrap" }}>A model always says<br /><span style={{ color: K.ok }}>"not fraud"</span>. Accuracy?</div>
      </In>
      {["50%", "87%", "99.87%", "0%"].map((o, i) => (
        <In key={o} at={OPT[i]} out={NEXT} x={540} y={650 + i * 130}>
          <div style={{ width: 760, display: "flex", alignItems: "center", gap: 30, padding: "18px 34px", border: "3px solid #4A443C", background: "rgba(18,16,14,0.92)" }}>
            <div style={{ width: 64, height: 64, borderRadius: 32, background: K.amber, color: "#000", fontFamily: F.title, fontWeight: 700, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>{"ABCD"[i]}</div>
            <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 52, color: K.white }}>{o}</div>
          </div>
        </In>
      ))}
      <In at={OPT[3] + 14} out={NEXT} x={540} y={1200}><div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 32, color: K.amber, whiteSpace: "nowrap" }}>▼ VOTE IN THE CAPTION POLL ▼</div></In>
      <In at={NEXT + 8} x={540} y={460}>
        <div style={{ width: 900, textAlign: "center", border: `3px solid ${K.red}`, padding: "30px 30px", background: "rgba(30,0,4,0.85)" }}>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: K.red, letterSpacing: "0.16em" }}>NEXT · EP 02 / 12</div>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 86, color: K.white, textTransform: "uppercase", marginTop: 8 }}>Follow the thief</div>
          <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 36, color: K.white, marginTop: 10 }}><span style={{ color: K.red, fontWeight: 800 }}>98%</span> of frauds do one strange thing…</div>
        </div>
      </In>
      <In at={CTA + 4} x={540} y={810}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, background: K.white, color: "#000", padding: "18px 40px", fontFamily: F.title, fontWeight: 700, fontSize: 52, textTransform: "uppercase", whiteSpace: "nowrap" }}>
          <svg width={50} height={50} viewBox="0 0 24 24"><path d="M4 4h16v11H9l-5 4z" fill="#000" /></svg>
          Comment "CODE" for the notebook
        </div>
      </In>
      <In at={FOL} x={540} y={1040} s0={0.7} dy={0}>
        <div style={{ transform: `scale(${1 - 0.08 * Math.sin(tap * Math.PI)})`, background: tap > 0.5 ? K.white : K.red, color: tap > 0.5 ? "#000" : K.white, padding: "22px 80px", fontFamily: F.title, fontWeight: 700, fontSize: 64, whiteSpace: "nowrap", boxShadow: `0 0 60px ${K.red}99` }}>{tap > 0.5 ? "✓ FOLLOWING" : "+ FOLLOW"}</div>
      </In>
      <In at={FOL + 4} x={540} y={1170}><div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 38, color: K.white }}>@curious_datascientist</div></In>
    </AbsoluteFill>
  );
};

// ---------- the reel ----------
const Abs: React.FC<{ id: SceneId; C: React.FC }> = ({ id, C }) => {
  const { fps } = useVideoConfig();
  const r = sceneRange(fps, id);
  const frame = useCurrentFrame();
  if (frame < r.from || frame >= r.from + r.duration) return null;
  const push = 1 + 0.025 * ((frame - r.from) / r.duration);
  return (
    <AbsoluteFill style={{ transform: `scale(${push})` }}>
      <C />
      {id !== "s1" && <Glitch at={r.from} dur={6} />}
    </AbsoluteFill>
  );
};
export const EpStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = totalFrames(fps);
  return (
    <AbsoluteFill style={{ background: K.bg }}>
      {([["s1", S1], ["s2", S2], ["s3", S3], ["s4", S4], ["s5", S5], ["s6", S6], ["s7", S7], ["s8", S8], ["s9", S9], ["s10", S10]] as [SceneId, React.FC][]).map(([id, C]) => <Abs key={id} id={id} C={C} />)}
      <Subs />
      <Grain amt={0.08} />
      <Letterbox ep="BUILD A FRAUD DETECTOR · EP 01 / 12" />
      <AbsoluteFill style={{ background: "#000", opacity: ease(frame, [total - 10, total - 1], [0, 1], EI), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
