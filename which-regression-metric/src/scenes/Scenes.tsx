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
  { k: "MAE", f: "Mean Absolute Error", c: C.cyan, use: "easy number, robust to outliers", icon: "📏" },
  { k: "MSE", f: "Mean Squared Error", c: C.orange, use: "training loss", icon: "🔨" },
  { k: "RMSE", f: "Root Mean Squared Error", c: "#FB7185", use: "big errors are costly", icon: "🚨" },
  { k: "MAPE", f: "Mean Absolute % Error", c: C.yellow, use: "error in % for business", icon: "💼" },
  { k: "R²", f: "R-squared", c: C.green, use: "how much you explain", icon: "📊" },
  { k: "ADJ R²", f: "Adjusted R-squared", c: C.violet, use: "compare models", icon: "⚖️" },
];

// SCENE 1 — HOOK: interviewer "error of 5, is that good?" → "yes, 5 is small 😎" → REJECTED → "5 marks or Rs 5 lakh?" →
// the whole cheat sheet (short name + full form + use) → save
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const GRID = Math.min(s.cueS(2, "every") - 4, ANS + 14);
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={540} at={0}>
          <Panel w={1000} h={420} color={C.cyan} style={{ gap: 6 }}>
            <Txt size={34} font="body" color={C.dim}>INTERVIEWER</Txt>
            <Txt size={50}>“Your model's error is</Txt>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 170, lineHeight: 1, color: C.yellow, textShadow: glowText(C.yellow, 0.6) }}>5</div>
            <Txt size={50}>Is that good?”</Txt>
          </Panel>
        </Pop>
        <Pop x={540} y={1010} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 52, color: "#0A1A3A", whiteSpace: "nowrap" }}>Yes, 5 is small! 😎</div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1020} size={110} />
      </div>
      {frame >= ANS - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={380} at={ANS}>
            <div style={{ display: "flex", alignItems: "center", gap: 26, fontFamily: F, fontWeight: 800, fontSize: 64, whiteSpace: "nowrap" }}>
              <span style={{ color: C.cyan }}>5 marks?</span><span style={{ color: C.dim, fontSize: 44 }}>or</span><span style={{ color: C.orange }}>Rs 5 lakh?</span>
            </div>
          </Pop>
          <div style={{ position: "absolute", left: 50, right: 50, top: 470, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {M.map((m, i) => {
              const p = ease(frame, [GRID + i * 3, GRID + 8 + i * 3], [0, 1]);
              return (
                <div key={m.k} style={{ opacity: p, transform: `scale(${0.7 + 0.3 * p})`, height: 210, borderRadius: 26, background: alpha(m.c, 0.16), border: `4px solid ${m.c}`, boxShadow: `0 0 22px ${alpha(m.c, 0.35)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, padding: "0 12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 44 }}>{m.icon}</span>
                    <span style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: m.c }}>{m.k}</span>
                  </div>
                  <Txt size={24} font="body" color={C.dim}>({m.f})</Txt>
                  <Txt size={30} font="body" style={{ textAlign: "center", whiteSpace: "normal", lineHeight: 1.15 }}>{m.use}</Txt>
                </div>
              );
            })}
          </div>
          <Pop x={540} y={1210} at={s.cueS(2, "Save") - 4}>
            <Pill color={C.green} size={36}>
              <Bookmark size={36} color={C.green} />
              SAVE THIS CHEAT SHEET
            </Pill>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// one metric per screen: name · what it tells you · the two examples (📚 exam marks vs 🏠 house prices) · use it when
const MetricScene: React.FC<{ id: `s${number}`; i: number; what: React.ReactNode; a: React.ReactNode; b: React.ReactNode; bw: string; use: React.ReactNode; note?: React.ReactNode }> = ({ id, i, what, a, b, bw, use, note }) => {
  const s = useScene(id);
  const m = M[i];
  const ex = (icon: string, task: string, v: React.ReactNode, at: number) => (
    <Side at={at}>
      <div style={{ width: 470, height: 270, boxSizing: "border-box", borderRadius: 26, background: "rgba(14,24,64,0.88)", border: `3px solid ${alpha(m.c, 0.7)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <div style={{ fontSize: 64 }}>{icon}</div>
        <Txt size={30} font="body" color={C.dim}>{task}</Txt>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 48, color: m.c, textShadow: glowText(m.c, 0.4), whiteSpace: "nowrap" }}>{v}</div>
      </div>
    </Side>
  );
  let bAt = s.sent(1).from + 30;
  try { bAt = s.cueS(1, bw) - 4; } catch { /* keep default */ }
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 14 }}>
        {M.map((x, j) => <div key={j} style={{ width: j === i ? 60 : 22, height: 22, borderRadius: 11, background: j === i ? m.c : j < i ? alpha(C.text, 0.5) : alpha(C.text, 0.15) }} />)}
      </div>
      <Pop x={540} y={320} at={0}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ fontSize: 90 }}>{m.icon}</span>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: m.k.length > 4 ? 110 : 128, color: m.c, textShadow: glowText(m.c, 0.5), whiteSpace: "nowrap" }}>{m.k}</span>
        </div>
      </Pop>
      <Pop x={540} y={430} at={4}>
        <Txt size={34} font="body" color={C.dim}>({m.f})</Txt>
      </Pop>
      <Pop x={540} y={520} at={s.sent(0).from + 4}>
        <Txt size={42} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 960, lineHeight: 1.3 }}>{what}</Txt>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", justifyContent: "center", gap: 30 }}>
        {ex("📚", "exam marks", a, s.sent(1).from - 4)}
        {ex("🏠", "house prices", b, bAt)}
      </div>
      {note ? <Pop x={540} y={940} at={s.sent(1).to - 10}>{note}</Pop> : null}
      <Pop x={540} y={1110} at={s.sent(2).from - 4}>
        <Panel w={1000} h={210} color={m.c} style={{ gap: 12 }}>
          <div style={{ padding: "6px 22px", borderRadius: 999, background: m.c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, letterSpacing: "0.14em", color: C.ink }}>USE IT WHEN</div>
          <Txt size={40} style={{ textAlign: "center", whiteSpace: "normal", width: 920, lineHeight: 1.25 }}>{use}</Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};
const N: React.FC<{ children: React.ReactNode; c?: string }> = ({ children, c = C.yellow }) => <Txt size={36} font="body" color={c}>{children}</Txt>;

export const S2: React.FC = () => (
  <MetricScene id="s2" i={0} what={<>the <span style={{ color: C.cyan }}>average miss</span>, in your target's units</>}
    a="off by 5 marks" b="off by Rs 5 lakh" bw="house"
    use={<>you want a number <span style={{ color: C.cyan }}>anyone understands</span> · outliers shouldn't dominate</>} />
);
export const S3: React.FC = () => (
  <MetricScene id="s3" i={1} what={<>punishes <span style={{ color: C.red }}>big misses</span> heavily</>}
    a="25 marks²" b="25 lakh²" bw="25"
    note={<N c={C.red}>squared units: nobody can read that 🤯</N>}
    use={<>it's the <span style={{ color: C.orange }}>loss while training</span> · not for reports</>} />
);
export const S4: React.FC = () => (
  <MetricScene id="s4" i={2} what={<>punishes big misses, but stays in <span style={{ color: "#FB7185" }}>real units</span></>}
    a="≈ 6 marks" b="≈ Rs 6 lakh" bw="house"
    use={<><span style={{ color: "#FB7185" }}>big errors are costly</span></>} />
);
export const S5: React.FC = () => (
  <MetricScene id="s5" i={3} what={<>the error in <span style={{ color: C.yellow }}>percent</span></>}
    a="off by 8%" b="off by 8%" bw="house"
    note={<N>same meaning in both ✓</N>}
    use={<>explaining to <span style={{ color: C.yellow }}>business people</span> · ✗ avoid if actuals can be 0</>} />
);
export const S6: React.FC = () => (
  <MetricScene id="s6" i={4} what={<>how much of the variation your model <span style={{ color: C.green }}>explains</span></>}
    a="R² = 0.85" b="R² = 0.85" bw="house"
    note={<N c={C.green}>no units: same meaning in both ✓</N>}
    use={<>judging the <span style={{ color: C.green }}>fit</span> · but never use it alone</>} />
);
export const S7: React.FC = () => (
  <MetricScene id="s7" i={5} what={<>R² that <span style={{ color: C.violet }}>punishes useless features</span></>}
    a={<span style={{ fontSize: 40 }}>+ 👟 shoe size</span>} b={<span style={{ fontSize: 40 }}>+ 🎨 paint colour</span>} bw="paint"
    note={<div style={{ display: "flex", gap: 40, fontFamily: F, fontWeight: 800, fontSize: 42, whiteSpace: "nowrap" }}><span style={{ color: C.red }}>R² ↑ fooled</span><span style={{ color: C.green }}>adj R² ↓ caught</span></div>}
    use={<>comparing models with <span style={{ color: C.violet }}>different numbers of features</span></>} />
);

// SCENE 8 — UNITS: model A (marks) vs model B (Rs lakh): same "5", different units → R² is unitless, ≤ 1 → quick rule
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const P2 = s.sent(1).from;
  const P3 = s.sent(2).from;
  const ph1 = 1 - ease(frame, [P2 - 8, P2], [0, 1]);
  const ph2 = ease(frame, [P2 - 8, P2], [0, 1]) * (1 - ease(frame, [P3 - 8, P3], [0, 1]));
  const ph3 = ease(frame, [P3 - 8, P3], [0, 1]);
  const X = (v: number) => 60 + ((v + 1) / 2) * 780; // −1 … 1 on screen, arrow continues left
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.yellow} size={42} solid>{ph3 > 0.5 ? "QUICK RULE" : "THE BIG DIFFERENCE: UNITS"}</Pill>
      </Pop>
      {ph1 > 0 ? (
        <AbsoluteFill style={{ opacity: ph1 }}>
          <Pop x={540} y={520} at={2}>
            <div style={{ display: "flex", alignItems: "center", gap: 30, fontFamily: F, fontWeight: 800, fontSize: 64, whiteSpace: "nowrap" }}>
              <span style={{ color: C.cyan }}>5 marks</span><span style={{ color: C.red }}>≠</span><span style={{ color: C.orange }}>Rs 5 lakh</span>
            </div>
          </Pop>
          <Pop x={540} y={760} at={s.cueS(0, "units.") - 4}>
            <Panel w={1000} h={220} color={C.red} style={{ gap: 10 }}>
              <Txt size={40}>MAE · MSE · RMSE carry <span style={{ color: C.yellow }}>units</span></Txt>
              <Txt size={36} color={C.red}>can't compare them across problems</Txt>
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
                <rect x={X(0)} y={110} width={X(1) - X(0)} height={60} rx={12} fill={alpha(C.green, 0.35)} opacity={ease(frame, [s.cueS(1, "usually") - 4, s.cueS(1, "usually") + 6], [0, 1])} />
                <rect x={20} y={110} width={X(0) - 20} height={60} rx={12} fill={alpha(C.red, 0.3)} opacity={ease(frame, [s.cueS(1, "below") - 4, s.cueS(1, "below") + 6], [0, 1])} />
                <line x1={20} y1={140} x2={X(1)} y2={140} stroke={C.text} strokeWidth={5} />
                <path d="M34 124 L14 140 L34 156" stroke={C.text} strokeWidth={5} fill="none" />
                {[{ v: 0, l: "0" }, { v: 1, l: "1" }].map((t) => (
                  <g key={t.l}><line x1={X(t.v)} y1={120} x2={X(t.v)} y2={160} stroke={C.text} strokeWidth={5} /><text x={X(t.v)} y={215} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.text}>{t.l}</text></g>
                ))}
                <g opacity={ease(frame, [s.cueS(1, "most") - 4, s.cueS(1, "most") + 6], [0, 1])}>
                  <line x1={X(1) + 6} y1={70} x2={X(1) + 6} y2={210} stroke={C.yellow} strokeWidth={8} />
                  <text x={X(1) - 6} y={58} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={32} fill={C.yellow}>max = 1 (perfect)</text>
                </g>
                <text x={X(0.5)} y={265} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={28} fill={C.green} opacity={ease(frame, [s.cueS(1, "usually") - 4, s.cueS(1, "usually") + 6], [0, 1])}>usual range</text>
                <text x={X(-0.5)} y={265} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={28} fill={C.red} opacity={ease(frame, [s.cueS(1, "below") - 4, s.cueS(1, "below") + 6], [0, 1])}>worse than the average</text>
              </svg>
            </Panel>
          </Pop>
          <Pop x={540} y={1040} at={s.cueS(1, "below") + 6}>
            <Txt size={38} font="body">0.85 means the same for marks and house prices ✓</Txt>
          </Pop>
        </AbsoluteFill>
      ) : null}
      {ph3 > 0 ? (
        <AbsoluteFill style={{ opacity: ph3 }}>
          <Pop x={540} y={540} at={s.cueS(2, "size") - 4}>
            <Panel w={1000} h={300} color={C.cyan} style={{ gap: 16 }}>
              <Txt size={40} font="body" color={C.dim}>size of the error?</Txt>
              <div style={{ display: "flex", gap: 24 }}><Chip t="MAE" c={C.cyan} size={60} /><Chip t="RMSE" c={"#FB7185"} size={60} /></div>
            </Panel>
          </Pop>
          <Pop x={540} y={900} at={s.cueS(2, "how") - 4}>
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

// SCENE 9 — END CARD (no quiz: the user asked for a slower pace)
export const S9: React.FC = () => {
  const s = useScene("s9");
  const FOL = s.sent(0).from;
  return (
    <AbsoluteFill>
      <Cta FOL={FOL} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
        chips={[{ l: "MAE", c: C.cyan }, { l: "RMSE", c: "#FB7185" }, { l: "R²", c: C.green }]} />
    </AbsoluteFill>
  );
};
