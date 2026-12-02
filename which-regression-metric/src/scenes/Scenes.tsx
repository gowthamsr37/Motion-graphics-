// Which regression metric should you use? Cheat-sheet reel (uses only, no formulas).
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
const M = [
  { k: "MAE", c: C.cyan, use: "easy number, robust to outliers", icon: "📏" },
  { k: "MSE", c: C.orange, use: "training loss", icon: "🔨" },
  { k: "RMSE", c: "#FB7185", use: "big errors are costly", icon: "🚨" },
  { k: "MAPE", c: C.yellow, use: "error in % for business", icon: "💼" },
  { k: "R²", c: C.green, use: "how much you explain", icon: "📊" },
  { k: "ADJ R²", c: C.violet, use: "compare models", icon: "⚖️" },
];

// SCENE 1 — HOOK + THE WHOLE CHEAT SHEET at frame 0
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <div style={{ textAlign: "center", fontFamily: F, fontWeight: 800, lineHeight: 1.0 }}>
          <div style={{ fontSize: 50, color: C.text }}>which</div>
          <div style={{ fontSize: 96, color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>REGRESSION METRIC?</div>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 50, right: 50, top: 400, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {M.map((m, i) => {
          const p = ease(frame, [2 + i * 2, 10 + i * 2], [0, 1]);
          return (
            <div key={m.k} style={{ opacity: p, transform: `scale(${0.7 + 0.3 * p})`, height: 220, borderRadius: 28, background: alpha(m.c, 0.16), border: `4px solid ${m.c}`, boxShadow: `0 0 24px ${alpha(m.c, 0.35)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: "0 16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 50 }}>{m.icon}</span>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 60, color: m.c }}>{m.k}</span>
              </div>
              <Txt size={32} font="body" style={{ textAlign: "center", whiteSpace: "normal", lineHeight: 1.2 }}>{m.use}</Txt>
            </div>
          );
        })}
      </div>
      <Pop x={540} y={1170} at={s.cueS(1, "Save") - 4}>
        <Pill color={C.green} size={36}>
          <Bookmark size={36} color={C.green} />
          SAVE THIS CHEAT SHEET
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// one metric per screen: name · what it tells you · a tiny visual · use it when
const MetricScene: React.FC<{ id: `s${number}`; i: number; what: React.ReactNode; use: React.ReactNode; visual: React.ReactNode }> = ({ id, i, what, use, visual }) => {
  const s = useScene(id);
  const m = M[i];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 14 }}>
        {M.map((x, j) => <div key={j} style={{ width: j === i ? 60 : 22, height: 22, borderRadius: 11, background: j === i ? m.c : j < i ? alpha(C.text, 0.5) : alpha(C.text, 0.15) }} />)}
      </div>
      <Pop x={540} y={340} at={0}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ fontSize: 100 }}>{m.icon}</span>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: m.k.length > 4 ? 120 : 140, color: m.c, textShadow: glowText(m.c, 0.5), whiteSpace: "nowrap" }}>{m.k}</span>
        </div>
      </Pop>
      <Pop x={540} y={540} at={s.sent(0).from + 4}>
        <Txt size={46} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 940, lineHeight: 1.3 }}>{what}</Txt>
      </Pop>
      <Pop x={540} y={790} at={s.sent(0).from + 14}>{visual}</Pop>
      <Pop x={540} y={1080} at={s.sent(1).from - 4}>
        <Panel w={1000} h={230} color={m.c} style={{ gap: 12 }}>
          <div style={{ padding: "6px 22px", borderRadius: 999, background: m.c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, letterSpacing: "0.14em", color: C.ink }}>USE IT WHEN</div>
          <Txt size={42} style={{ textAlign: "center", whiteSpace: "normal", width: 920, lineHeight: 1.25 }}>{use}</Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};
const Bars: React.FC<{ v: number[]; c: string; hi?: number; at: number }> = ({ v, c, hi, at }) => {
  const frame = useCurrentFrame();
  const mx = Math.max(...v);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 22, height: 200 }}>
      {v.map((x, i) => <div key={i} style={{ width: 110, height: Math.max(10, (x / mx) * 190 * ease(frame, [at + i * 4, at + 14 + i * 4], [0, 1])), borderRadius: 12, background: i === hi ? C.red : c, boxShadow: i === hi ? `0 0 24px ${C.red}` : undefined }} />)}
    </div>
  );
};

export const S2: React.FC = () => {
  const s = useScene("s2");
  return <MetricScene id="s2" i={0} what={<>the <span style={{ color: C.cyan }}>average miss</span>, in your target's units</>}
    visual={<div style={{ fontFamily: F, fontWeight: 800, fontSize: 80, color: C.text, whiteSpace: "nowrap" }}>off by <span style={{ color: C.cyan }}>5 marks</span></div>}
    use={<>you want a number <span style={{ color: C.cyan }}>anyone understands</span> · outliers shouldn't dominate</>} />;
};
export const S3: React.FC = () => {
  const s = useScene("s3");
  return <MetricScene id="s3" i={1} what={<>punishes <span style={{ color: C.red }}>big misses</span> heavily</>}
    visual={<Bars v={[4, 9, 16, 121]} c={C.orange} hi={3} at={s.sent(0).from + 14} />}
    use={<>it's the <span style={{ color: C.orange }}>loss while training</span> · not for reports</>} />;
};
export const S4: React.FC = () => {
  const s = useScene("s4");
  return <MetricScene id="s4" i={2} what={<>punishes big misses, but stays in <span style={{ color: "#FB7185" }}>real units</span></>}
    visual={<div style={{ display: "flex", alignItems: "center", gap: 30 }}><Bars v={[2, 3, 4, 11]} c={"#FB7185"} hi={3} at={s.sent(0).from + 14} /><div style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: C.text, whiteSpace: "nowrap" }}>6.1 marks</div></div>}
    use={<><span style={{ color: "#FB7185" }}>big errors are costly</span> (a very wrong forecast hurts)</>} />;
};
export const S5: React.FC = () => (
  <MetricScene id="s5" i={3} what={<>the error in <span style={{ color: C.yellow }}>percent</span></>}
    visual={<div style={{ fontFamily: F, fontWeight: 800, fontSize: 90, color: C.text, whiteSpace: "nowrap" }}>“off by <span style={{ color: C.yellow }}>8%</span>”</div>}
    use={<>explaining to <span style={{ color: C.yellow }}>business people</span> · ✗ avoid if actuals can be 0</>} />
);
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const p = ease(frame, [s.sent(0).from + 14, s.sent(0).from + 40], [0, 0.85]);
  return <MetricScene id="s6" i={4} what={<>how much of the variation your model <span style={{ color: C.green }}>explains</span></>}
    visual={<div style={{ width: 820, display: "flex", flexDirection: "column", gap: 12 }}><div style={{ height: 60, borderRadius: 30, background: alpha(C.text, 0.12), overflow: "hidden" }}><div style={{ width: `${p * 100}%`, height: "100%", background: C.green }} /></div><Txt size={44} style={{ textAlign: "center" }}>explains <span style={{ color: C.green }}>{Math.round(p * 100)}%</span></Txt></div>}
    use={<>judging the <span style={{ color: C.green }}>fit</span> · but never use it alone</>} />;
};
export const S7: React.FC = () => (
  <MetricScene id="s7" i={5} what={<>R² that <span style={{ color: C.violet }}>punishes useless features</span></>}
    visual={<div style={{ display: "flex", gap: 34, fontFamily: F, fontWeight: 800, fontSize: 48, whiteSpace: "nowrap" }}><span style={{ color: C.text }}>+ 👟 useless feature</span><span style={{ color: C.red }}>R² ↑</span><span style={{ color: C.green }}>adj ↓</span></div>}
    use={<>comparing models with <span style={{ color: C.violet }}>different numbers of features</span></>} />
);

// SCENE 8 — UNITS: model A (marks) vs model B (Rs lakh): same "5", different units → R² is unitless, ≤ 1 → quick rule
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const P2 = s.sent(2).from;
  const P3 = s.sent(3).from;
  const ph1 = 1 - ease(frame, [P2 - 8, P2], [0, 1]);
  const ph2 = ease(frame, [P2 - 8, P2], [0, 1]) * (1 - ease(frame, [P3 - 8, P3], [0, 1]));
  const ph3 = ease(frame, [P3 - 8, P3], [0, 1]);
  const card = (tag: string, icon: string, task: string, mae: string, c: string, at: number) => (
    <Side at={at}>
      <Panel w={480} h={430} color={c} style={{ gap: 10 }}>
        <Txt size={30} font="body" color={C.dim}>{tag}</Txt>
        <div style={{ fontSize: 80 }}>{icon}</div>
        <Txt size={38}>{task}</Txt>
        <Txt size={30} font="body" color={C.dim}>MAE</Txt>
        <Txt size={64} color={c} glow>{mae}</Txt>
      </Panel>
    </Side>
  );
  const X = (v: number) => 60 + ((v + 1) / 2) * 780; // −1 … 1 on screen, arrow continues left
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.yellow} size={42} solid>{ph3 > 0.5 ? "QUICK RULE" : "THE BIG DIFFERENCE: UNITS"}</Pill>
      </Pop>
      {ph1 > 0 ? (
        <AbsoluteFill style={{ opacity: ph1 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 30 }}>
            {card("MODEL A", "📚", "exam marks", "5 marks", C.cyan, s.cueS(0, "A") - 4)}
            {card("MODEL B", "🏠", "house prices", "Rs 5 lakh", C.orange, s.cueS(0, "B") - 4)}
          </div>
          <Pop x={540} y={930} at={s.sent(1).from - 4}>
            <Txt size={46}>same <span style={{ color: C.yellow }}>5</span>, different <span style={{ color: C.yellow }}>units</span></Txt>
          </Pop>
          <Pop x={540} y={1060} at={s.cueS(1, "size,") - 4}>
            <Panel w={1000} h={150} color={C.red}>
              <Txt size={36}>MAE · MSE · RMSE: any size → <span style={{ color: C.red }}>can't compare across problems</span></Txt>
            </Panel>
          </Pop>
        </AbsoluteFill>
      ) : null}
      {ph2 > 0 ? (
        <AbsoluteFill style={{ opacity: ph2 }}>
          <Pop x={540} y={430} at={P2}>
            <Txt size={60}><span style={{ color: C.green }}>R²</span> has <span style={{ color: C.green }}>no units</span></Txt>
          </Pop>
          <Pop x={540} y={720} at={P2 + 6}>
            <Panel w={1000} h={380} color={C.green}>
              <svg width={920} height={300} viewBox="0 0 920 300">
                <rect x={X(0)} y={110} width={X(1) - X(0)} height={60} rx={12} fill={alpha(C.green, 0.35)} opacity={ease(frame, [s.cueS(2, "usually") - 4, s.cueS(2, "usually") + 6], [0, 1])} />
                <rect x={20} y={110} width={X(0) - 20} height={60} rx={12} fill={alpha(C.red, 0.3)} opacity={ease(frame, [s.cueS(2, "below") - 4, s.cueS(2, "below") + 6], [0, 1])} />
                <line x1={20} y1={140} x2={X(1)} y2={140} stroke={C.text} strokeWidth={5} />
                <path d="M34 124 L14 140 L34 156" stroke={C.text} strokeWidth={5} fill="none" />
                {[{ v: 0, l: "0" }, { v: 1, l: "1" }].map((t) => (
                  <g key={t.l}><line x1={X(t.v)} y1={120} x2={X(t.v)} y2={160} stroke={C.text} strokeWidth={5} /><text x={X(t.v)} y={215} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.text}>{t.l}</text></g>
                ))}
                <g opacity={ease(frame, [s.cueS(2, "most") - 4, s.cueS(2, "most") + 6], [0, 1])}>
                  <line x1={X(1) + 6} y1={70} x2={X(1) + 6} y2={210} stroke={C.yellow} strokeWidth={8} />
                  <text x={X(1) - 6} y={58} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={32} fill={C.yellow}>max = 1 (perfect)</text>
                </g>
                <text x={X(0.5)} y={265} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={28} fill={C.green} opacity={ease(frame, [s.cueS(2, "usually") - 4, s.cueS(2, "usually") + 6], [0, 1])}>usual range</text>
                <text x={X(-0.5)} y={265} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={28} fill={C.red} opacity={ease(frame, [s.cueS(2, "below") - 4, s.cueS(2, "below") + 6], [0, 1])}>worse than the average</text>
              </svg>
            </Panel>
          </Pop>
          <Pop x={540} y={1040} at={s.cueS(2, "below") + 6}>
            <Txt size={38} font="body">0.85 means the same for marks and house prices ✓</Txt>
          </Pop>
        </AbsoluteFill>
      ) : null}
      {ph3 > 0 ? (
        <AbsoluteFill style={{ opacity: ph3 }}>
          <Pop x={540} y={540} at={s.cueS(3, "size") - 4}>
            <Panel w={1000} h={300} color={C.cyan} style={{ gap: 16 }}>
              <Txt size={40} font="body" color={C.dim}>size of the error?</Txt>
              <div style={{ display: "flex", gap: 24 }}><Chip t="MAE" c={C.cyan} size={60} /><Chip t="RMSE" c={"#FB7185"} size={60} /></div>
            </Panel>
          </Pop>
          <Pop x={540} y={900} at={s.cueS(3, "how") - 4}>
            <Panel w={1000} h={300} color={C.green} style={{ gap: 16 }}>
              <Txt size={40} font="body" color={C.dim}>how much do you explain?</Txt>
              <Chip t="R²" c={C.green} size={60} />
            </Panel>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 9 — QUIZ: huge outliers you don't want to dominate → B, MAE + END CARD
const OPTS = [{ l: "RMSE", c: "#FB7185" }, { l: "MAE", c: C.cyan }, { l: "MSE", c: C.orange }, { l: "R²", c: C.green }];
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "metric?");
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
              <Txt size={44}>a few <span style={{ color: C.red }}>huge outliers</span> you don't</Txt>
              <Txt size={44}>want to dominate: which metric?</Txt>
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
          chips={[{ l: "MAE", c: C.cyan }, { l: "RMSE", c: "#FB7185" }, { l: "R²", c: C.green }]} />
      ) : null}
    </AbsoluteFill>
  );
};
