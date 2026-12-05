// Myth-busting reel: "R² = 0.95 means 95% accurate" → MYTH. Proof: city house prices (Rs 20 lakh–5 crore), R² 0.95, typical error ≈ Rs 22 lakh.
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
// x̄ / ȳ drawn with a real bar (the combining macron renders badly in the display font)
const Bar: React.FC<{ ch: string }> = ({ ch }) => (
  <span style={{ position: "relative", display: "inline-block", padding: "0 0.04em" }}>
    <span style={{ position: "absolute", left: "0.06em", right: "0.06em", top: "0.08em", height: "0.08em", borderRadius: "0.04em", background: "currentColor" }} />
    {ch}
  </span>
);
const XB: React.FC = () => <Bar ch="x" />;
const YB: React.FC = () => <Bar ch="y" />;
// (actual, predicted) house prices in Rs lakh, spread from 20 lakh to 5 crore; misses ~ ±22 lakh
const HOUSES: [number, number][] = [[25, 48], [32, 14], [40, 62], [55, 38], [70, 95], [90, 70], [120, 142], [150, 128], [200, 224], [260, 238], [320, 345], [400, 378], [470, 492]];
const MythStamp: React.FC<{ at: number; y: number; text?: string; c?: string }> = ({ at, y, text = "MYTH ❌", c = C.red }) => <Stamp at={at} text={text} y={y} size={110} c={c} />;

// SCENE 1 — HOOK: "R² = 0.95 → 95% accurate?" → MYTH ❌ → let's burst it 💥
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const W = s.cueS(1, "Wrong.");
  const pulse = 1 + 0.03 * Math.sin(frame * 0.15);
  return (
    <AbsoluteFill>
      <Pop x={540} y={210} at={-30}>
        <Pill color={C.yellow} size={32} solid>💥 MYTH BUSTER</Pill>
      </Pop>
      <Pop x={540} y={560} at={-30}>
        <Panel w={1000} h={520} color={C.cyan} style={{ gap: 14 }}>
          <Txt size={34} font="body" color={C.dim}>your regression model</Txt>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 180, color: C.cyan, textShadow: glowText(C.cyan, 0.6), transform: `scale(${pulse})`, lineHeight: 1 }}>R² = 0.95</div>
          <Txt size={70} color={C.text}>→ 95% <span style={{ color: C.yellow }}>accurate</span>? 🤔</Txt>
        </Panel>
      </Pop>
      <MythStamp at={W} y={620} />
      <Pop x={540} y={1000} at={s.cueS(1, "common") - 4}>
        <Txt size={44}>one of the <span style={{ color: C.red }}>most common myths</span> in data science</Txt>
      </Pop>
      <Pop x={540} y={1130} at={s.cueS(1, "burst") - 4}>
        <Pill color={C.green} size={40} solid>LET'S BURST IT 💥</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — WHAT R² REALLY MEANS: ✗ "95% of predictions correct" vs ✓ "explains 95% of the variance" + a variance bar
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const V = s.cueS(0, "variance");
  const p = ease(frame, [V, V + 24], [0, 0.95]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHAT R² REALLY MEANS" c={C.cyan} t={<>not accuracy, <span style={{ color: C.cyan }}>variance explained</span></>} />
      </Pop>
      <Pop x={540} y={470} at={V - 4}>
        <div style={{ width: 920 }}>
          <div style={{ display: "flex", height: 70, borderRadius: 18, overflow: "hidden", border: `3px solid ${alpha(C.text, 0.3)}` }}>
            <div style={{ width: `${p * 100}%`, background: C.green, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 36, color: C.ink }}>{p > 0.5 ? "explained 95%" : ""}</div>
            <div style={{ flex: 1, background: alpha(C.red, 0.4) }} />
          </div>
          <Txt size={28} font="body" color={C.dim} style={{ marginTop: 10, textAlign: "center" }}>variation in house prices</Txt>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 40, right: 40, top: 640, display: "flex", flexDirection: "column", gap: 24 }}>
        <Pop x={0} y={0} at={s.sent(1).from - 4} anchor="left" style={{ position: "relative", transform: "none" }}>
          <div style={{ height: 160, borderRadius: 26, background: alpha(C.green, 0.15), border: `4px solid ${C.green}`, display: "flex", alignItems: "center", gap: 24, padding: "0 30px" }}>
            <Txt size={70} color={C.green}>✓</Txt><Txt size={42}>explains <span style={{ color: C.green }}>95% of the variance</span></Txt>
          </div>
        </Pop>
        <Pop x={0} y={0} at={s.cueS(1, "Not") - 4} anchor="left" style={{ position: "relative", transform: "none" }}>
          <div style={{ position: "relative", height: 160, borderRadius: 26, background: alpha(C.red, 0.12), border: `4px solid ${C.red}`, display: "flex", alignItems: "center", gap: 24, padding: "0 30px" }}>
            <Txt size={70} color={C.red}>✗</Txt><Txt size={42} color={C.dim}>95% of predictions are correct</Txt>
            <div style={{ position: "absolute", left: 120, right: 40, top: 76, height: 6, background: C.red, transform: `scaleX(${ease(frame, [s.cueS(1, "correct.") - 2, s.cueS(1, "correct.") + 10], [0, 1])})`, transformOrigin: "left" }} />
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 3 — ACCURACY DOESN'T APPLY: classification (exactly right ✓/✗) vs regression (41.7 vs 42 → never exact)
export const S3: React.FC = () => {
  const s = useScene("s3");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="ACCURACY ≠ REGRESSION" c={C.yellow} t={<>accuracy is a <span style={{ color: C.yellow }}>classification</span> idea</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 26 }}>
        <Side at={s.sent(0).from - 4}>
          <Panel w={480} h={600} color={C.green} style={{ gap: 16 }}>
            <Txt size={38} color={C.green}>CLASSIFICATION</Txt>
            {[["📧 spam", "spam", true], ["📧 not spam", "not spam", true], ["📧 spam", "not spam", false]].map(([a, p, ok], i) => (
              <div key={i} style={{ width: 420, display: "flex", justifyContent: "space-between", padding: "12px 18px", borderRadius: 16, background: "rgba(10,14,40,0.6)" }}>
                <Txt size={28} font="body">{a as string} → {p as string}</Txt><Txt size={34} color={ok ? C.green : C.red}>{ok ? "✓" : "✗"}</Txt>
              </div>
            ))}
            <Txt size={30} font="body">exactly right or wrong</Txt>
          </Panel>
        </Side>
        <Side at={s.sent(1).from - 4}>
          <Panel w={480} h={600} color={C.orange} style={{ gap: 16 }}>
            <Txt size={38} color={C.orange}>REGRESSION</Txt>
            <div style={{ fontSize: 80 }}>🏠</div>
            <Txt size={32} font="body" color={C.dim}>actual: Rs 42 lakh</Txt>
            <Txt size={32} font="body" color={C.orange}>predicted: Rs 41.7 lakh</Txt>
            <Txt size={30} font="body">never <span style={{ color: C.red }}>exactly</span> right</Txt>
          </Panel>
        </Side>
      </div>
      <Pop x={540} y={1100} at={s.cueS(1, "apply.") - 4}>
        <Pill color={C.red} size={36} solid>“95% ACCURATE” MAKES NO SENSE HERE</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — THE PROOF: predicted vs actual for city house prices (Rs 20 lakh – 5 crore) → R² 0.95 → typical error ≈ Rs 22 lakh
const Scatter2: React.FC<{ at: number; bandAt: number; r2At: number }> = ({ at, bandAt, r2At }) => {
  const frame = useCurrentFrame();
  const X = (v: number) => 70 + (v / 500) * 780;
  const Y = (v: number) => 500 - (v / 500) * 450;
  const b = ease(frame, [bandAt - 2, bandAt + 14], [0, 1]);
  return (
    <svg width={900} height={560} viewBox="0 0 900 560">
      <line x1={X(0)} y1={Y(0)} x2={X(520)} y2={Y(0)} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
      <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(520)} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
      <text x={X(500)} y={Y(0) + 40} textAnchor="end" fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.dim}>actual price →</text>
      <text x={X(0) + 10} y={Y(500) - 10} fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.dim}>predicted ↑</text>
      <path d={`M${X(0)} ${Y(22)} L${X(500)} ${Y(522)} L${X(500)} ${Y(478)} L${X(22)} ${Y(0)} Z`} fill={alpha(C.yellow, 0.18)} opacity={b} />
      <line x1={X(0)} y1={Y(0)} x2={X(500)} y2={Y(500)} stroke={C.yellow} strokeWidth={4} strokeDasharray="10 8" />
      {HOUSES.map(([a, p], i) => (
        <g key={i} opacity={ease(frame, [at + i * 2, at + i * 2 + 6], [0, 1])}>
          <line x1={X(a)} y1={Y(a)} x2={X(a)} y2={Y(p)} stroke={C.red} strokeWidth={3} opacity={b} />
          <circle cx={X(a)} cy={Y(p)} r={12} fill={C.cyan} />
        </g>
      ))}
      <g opacity={ease(frame, [r2At - 4, r2At + 6], [0, 1])}>
        <rect x={560} y={90} width={300} height={90} rx={18} fill={alpha(C.green, 0.2)} stroke={C.green} strokeWidth={3} />
        <text x={710} y={150} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={48} fill={C.green}>R² = 0.95</text>
      </g>
      <text x={X(250)} y={Y(330)} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={32} fill={C.yellow} opacity={b}>± Rs 22 lakh</text>
    </svg>
  );
};
export const S4: React.FC = () => {
  const s = useScene("s4");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE PROOF" c={C.green} t={<>house prices: <span style={{ color: C.green }}>Rs 20 L – 5 Cr</span> 🏙️</>} />
      </Pop>
      <Pop x={540} y={700} at={4}>
        <Panel w={1000} h={640} color={C.green}><Scatter2 at={s.cueS(0, "predicts") - 4} r2At={s.cueS(1, "0.95.")} bandAt={s.cueS(2, "typical")} /></Panel>
      </Pop>
      <Pop x={540} y={1100} at={s.cueS(2, "22") - 4}>
        <Pill color={C.red} size={40} solid>TYPICAL ERROR ≈ RS 22 LAKH</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 5 — SAME MODEL, TWO HOUSES: villa Rs 5 crore → 4% off ✓ · flat Rs 30 lakh → 70%+ off ✗
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const card = (icon: string, t: string, price: string, pct: number, lab: string, c: string, at: number) => {
    const p = ease(frame, [at + 10, at + 30], [0, 1]);
    return (
      <Side at={at - 4}>
        <Panel w={480} h={600} color={c} style={{ gap: 14 }}>
          <div style={{ fontSize: 110 }}>{icon}</div>
          <Txt size={40}>{t}</Txt>
          <Txt size={34} font="body" color={C.dim}>{price} · miss Rs 22 lakh</Txt>
          <div style={{ width: 400, height: 40, borderRadius: 12, background: alpha(C.text, 0.1), overflow: "hidden" }}><div style={{ width: `${Math.min(pct, 100) * p}%`, height: "100%", background: c }} /></div>
          <Txt size={80} color={c} glow>{Math.round(pct * p)}%</Txt>
          <Txt size={32} color={c}>{lab}</Txt>
        </Panel>
      </Side>
    );
  };
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="SAME MODEL, SAME R²" c={C.red} t={<>two houses, <span style={{ color: C.red }}>two stories</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 26 }}>
        {card("🏰", "villa", "Rs 5 crore", 4, "small miss ✓", C.green, s.sent(0).from)}
        {card("🏠", "flat", "Rs 30 lakh", 73, "70%+ off ✗", C.red, s.sent(1).from)}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 6 — WHY: R² is relative → the huge price range dwarfs a Rs 22 lakh error
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const V = s.cueS(1, "varies"), E = s.cueS(1, "errors");
  const pv = ease(frame, [V - 2, V + 20], [0, 1]), pe = ease(frame, [E - 2, E + 12], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHY?" c={C.violet} t={<>R² is <span style={{ color: C.violet }}>relative</span></>} />
      </Pop>
      <Pop x={540} y={560} at={V - 6}>
        <Panel w={1000} h={420} color={C.violet} style={{ alignItems: "flex-start", padding: "0 40px", gap: 26 }}>
          <Txt size={32} font="body" color={C.dim}>how much prices vary</Txt>
          <div style={{ width: 900 * pv, height: 70, borderRadius: 16, background: C.violet, display: "flex", alignItems: "center", paddingLeft: 20, boxSizing: "border-box" }}><span style={{ fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink, opacity: pv > 0.6 ? 1 : 0, whiteSpace: "nowrap" }}>Rs 20 lakh … Rs 5 crore</span></div>
          <Txt size={32} font="body" color={C.dim}>the model's typical error</Txt>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}><div style={{ width: 40 * pe, height: 70, borderRadius: 12, background: C.red }} /><Txt size={40} color={C.red}>Rs 22 lakh</Txt></div>
        </Panel>
      </Pop>
      <Pop x={540} y={1000} at={s.cueS(1, "high.") - 6}>
        <Txt size={40} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 940, lineHeight: 1.3 }}>big errors look <span style={{ color: C.yellow }}>small</span> next to big variation → <span style={{ color: C.green }}>R² stays high</span></Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 7 — MORE TRAPS: overfitting (train 0.95 vs test 0.60) · leakage (🔑 a feature that contains the answer) → check on test data
export const S7: React.FC = () => {
  const s = useScene("s7");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="IT CAN HIDE MORE" c={C.red} t={<>high R² ≠ <span style={{ color: C.red }}>good model</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 26 }}>
        <Side at={s.cueS(0, "Overfitting:") - 4}>
          <Panel w={480} h={520} color={C.orange} style={{ gap: 16 }}>
            <div style={{ fontSize: 90 }}>🤓</div>
            <Txt size={40} color={C.orange}>OVERFITTING</Txt>
            <Txt size={36}>train R² <span style={{ color: C.green }}>0.95</span></Txt>
            <Txt size={36}>test R² <span style={{ color: C.red }}>0.60</span></Txt>
          </Panel>
        </Side>
        <Side at={s.cueS(0, "leakage:") - 4}>
          <Panel w={480} h={520} color={C.red} style={{ gap: 16 }}>
            <div style={{ fontSize: 90 }}>🔑</div>
            <Txt size={40} color={C.red}>DATA LEAKAGE</Txt>
            <Txt size={32} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 420 }}>a feature secretly contains the answer</Txt>
          </Panel>
        </Side>
      </div>
      <Pop x={540} y={1060} at={s.sent(1).from - 4}>
        <Pill color={C.green} size={40} solid>✅ ALWAYS CHECK ON TEST DATA</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — WHAT TO REPORT: R² (variance explained) + MAE / RMSE (error in Rs) + MAPE (% error)
export const S8: React.FC = () => {
  const s = useScene("s8");
  const R = [
    { k: "R²", f: "R-squared", d: "how much variance you explain", c: C.green, at: s.sent(0).from + 20 },
    { k: "MAE · RMSE", f: "mean absolute · root mean squared error", d: "the error in rupees", c: C.cyan, at: s.cueS(1, "mean") - 4 },
    { k: "MAPE", f: "mean absolute percentage error", d: "the error in %, for business", c: C.yellow, at: s.cueS(1, "percentage") - 4 },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHAT TO REPORT" c={C.green} t={<>R² <span style={{ color: C.yellow }}>+</span> an error in real units</>} />
      </Pop>
      {R.map((r, i) => (
        <Pop key={r.k} x={540} y={460 + i * 220} at={r.at}>
          <Panel w={1000} h={190} color={r.c} style={{ flexDirection: "row", justifyContent: "flex-start", gap: 26, padding: "0 30px" }}>
            <div style={{ width: 300, padding: "12px 0", textAlign: "center", borderRadius: 16, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 40, color: C.ink }}>{r.k}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <Txt size={24} font="body" color={C.dim}>({r.f})</Txt>
              <Txt size={38}>{r.d}</Txt>
            </div>
          </Panel>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

// SCENE 9 — MYTH vs FACT (save)
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const F2 = s.sent(1).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Txt size={56} color={C.yellow} glow>REMEMBER THIS</Txt>
      </Pop>
      <Pop x={540} y={520} at={s.sent(0).from - 4}>
        <div style={{ position: "relative", width: 1000, height: 260, boxSizing: "border-box", borderRadius: 28, background: alpha(C.red, 0.14), border: `4px solid ${C.red}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <div style={{ padding: "6px 22px", borderRadius: 999, background: C.red, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>MYTH ❌</div>
          <Txt size={50} color={C.dim}>R² 0.95 = 95% accurate</Txt>
          <div style={{ position: "absolute", left: 120, right: 120, top: 170, height: 6, background: C.red, transform: `scaleX(${ease(frame, [F2 - 10, F2], [0, 1])})`, transformOrigin: "left" }} />
        </div>
      </Pop>
      <Pop x={540} y={830} at={F2 - 4}>
        <Panel w={1000} h={300} color={C.green} style={{ gap: 10 }}>
          <div style={{ padding: "6px 22px", borderRadius: 999, background: C.green, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>FACT ✓</div>
          <Txt size={44}>explains <span style={{ color: C.green }}>95% of the variance</span></Txt>
          <Txt size={40}>errors can still be <span style={{ color: C.red }}>huge</span></Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={1080} at={s.cueS(1, "Save") - 4}>
        <Pill color={C.green} size={34}>
          <Bookmark size={34} color={C.green} />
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
      <Cta FOL={FOL} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "simple!")}
        chips={[{ l: "R² = variance", c: C.green }, { l: "≠ accuracy", c: C.red }]} />
    </AbsoluteFill>
  );
};
