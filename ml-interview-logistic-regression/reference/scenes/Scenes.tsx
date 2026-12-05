// ML Interview (unnumbered): bias vs variance. Hook: 99% train / 60% test → "high bias" → REJECTED.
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
const BC = C.orange; // bias
const VC = C.violet; // variance
// a dartboard with 8 darts: offset (bias) and spread (variance)
const Board: React.FC<{ off: number; spread: number; at: number; size?: number; label?: React.ReactNode; c?: string }> = ({ off, spread, at, size = 300, label, c = C.cyan }) => {
  const frame = useCurrentFrame();
  const ang = [0.3, 1.2, 2.0, 2.9, 3.7, 4.5, 5.3, 6.0];
  const rad = [0.9, 0.5, 1.0, 0.7, 0.4, 0.95, 0.6, 0.8];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <svg width={size} height={size} viewBox="0 0 200 200">
        {[90, 66, 42, 18].map((r, i) => <circle key={r} cx={100} cy={100} r={r} fill={i % 2 ? alpha(C.text, 0.08) : alpha(C.text, 0.16)} stroke={alpha(C.text, 0.3)} strokeWidth={1.5} />)}
        <circle cx={100} cy={100} r={7} fill={C.red} />
        {ang.map((a, i) => {
          const p = ease(frame, [at + i * 3, at + i * 3 + 5], [0, 1]);
          const x = 100 + off + Math.cos(a) * rad[i] * spread;
          const y = 100 - off * 0.7 + Math.sin(a) * rad[i] * spread;
          return <circle key={i} cx={x} cy={y} r={6 * p} fill={c} stroke="#fff" strokeWidth={1.5} opacity={p} />;
        })}
      </svg>
      {label}
    </div>
  );
};
// data points + a fitted curve (straight / just right / wiggly)
const PTS = Array.from({ length: 12 }, (_, i) => { const x = 30 + i * 36; const t = x / 460; const y = 260 - 190 * Math.sin(t * Math.PI * 0.95) + (((i * 37) % 23) - 11) * 2.2; return { x, y }; });
const Fit: React.FC<{ kind: "line" | "good" | "wiggle"; c: string; at: number; w?: number }> = ({ kind, c, at, w = 460 }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at, at + 24], [0, 1]);
  let d = "";
  if (kind === "line") d = "M20 200 L460 120";
  else if (kind === "good") d = Array.from({ length: 45 }, (_, i) => { const x = 20 + i * 10; return `${i ? "L" : "M"}${x} ${260 - 190 * Math.sin((x / 460) * Math.PI * 0.95)}`; }).join(" ");
  else d = PTS.map((q, i) => `${i ? "L" : "M"}${q.x} ${q.y}`).join(" ");
  return (
    <svg width={w} height={w * 0.65} viewBox="0 0 480 300">
      <line x1={10} y1={290} x2={475} y2={290} stroke={alpha(C.text, 0.4)} strokeWidth={3} />
      {PTS.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={8} fill={C.text} />)}
      <path d={d} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - p)} />
    </svg>
  );
};

// SCENE 1 — HOOK: interviewer "99% train, 60% test: high bias or high variance?" → "High bias! 😎" → REJECTED → SELECTED + 4 parts
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const CH = [
    { t: "WHAT THEY ARE", w: "what", c: C.cyan },
    { t: "HOW TO SPOT THEM", w: "spot", c: C.yellow },
    { t: "THE TRADE-OFF", w: "trade-off,", c: C.green },
    { t: "HOW TO FIX EACH", w: "fix", c: C.red },
  ];
  const bar = (l: string, v: number, c: string, at: number) => {
    const p = ease(frame, [at, at + 18], [0, 1]);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 120, fontFamily: F, fontWeight: 800, fontSize: 34, color: C.dim }}>{l}</div>
        <div style={{ width: 560, height: 54, borderRadius: 14, background: alpha(C.text, 0.1), overflow: "hidden" }}><div style={{ width: `${v * p}%`, height: "100%", background: c }} /></div>
        <div style={{ width: 120, fontFamily: F, fontWeight: 800, fontSize: 48, color: c }}>{Math.round(v * p)}%</div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={560} at={0}>
          <Panel w={1000} h={470} color={C.cyan} style={{ gap: 18 }}>
            <Txt size={32} font="body" color={C.dim}>INTERVIEWER</Txt>
            {bar("train", 99, C.green, 4)}
            {bar("test", 60, C.red, 14)}
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: C.text, textAlign: "center" }}>“High <span style={{ color: BC }}>bias</span> or high <span style={{ color: VC }}>variance</span>?”</div>
          </Panel>
        </Pop>
        <Pop x={540} y={1010} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 54, color: "#0A1A3A", whiteSpace: "nowrap" }}>High bias! 😎</div>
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

// SCENE 2 — DARTBOARD: bias = off target, variance = spread; 4 boards; the goal = low/low
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const B = s.cueS(0, "Bias"), V = s.sent(1).from, G = s.sent(2).from;
  const hl = frame >= G - 4;
  const lab = (t: string, c: string) => <Txt size={28} font="body" color={c}>{t}</Txt>;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE DARTBOARD" c={C.cyan} t={<><span style={{ color: BC }}>bias</span> = off target · <span style={{ color: VC }}>variance</span> = spread</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "grid", gridTemplateColumns: "460px 460px", justifyContent: "center", gap: 20 }}>
        {[
          { off: 0, sp: 14, t: "low bias · low variance ✓", c: C.green, at: G, glow: true },
          { off: 52, sp: 14, t: "high bias · low variance", c: BC, at: B + 4 },
          { off: 0, sp: 70, t: "low bias · high variance", c: VC, at: V + 4 },
          { off: 45, sp: 70, t: "high bias · high variance", c: C.red, at: V + 30 },
        ].map((b) => (
          <div key={b.t} style={{ height: 420, borderRadius: 26, background: "rgba(14,24,64,0.85)", border: `4px solid ${b.glow && hl ? C.green : alpha(b.c, 0.5)}`, boxShadow: b.glow && hl ? `0 0 34px ${C.green}` : undefined, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Board off={b.off} spread={b.sp} at={b.at} size={320} c={b.c} label={lab(b.t, b.c)} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 3 — HIGH BIAS: too simple, underfits (a straight line through a curve) · bad train + bad test
// SCENE 4 — HIGH VARIANCE: too complex, overfits (wiggles through every point) · great train, bad test → sweet spot
const FitScene: React.FC<{ id: `s${number}`; tag: string; c: string; title: React.ReactNode; kind: "line" | "wiggle"; train: string; test: string; trainOk: boolean; sweet?: boolean }> = ({ id, tag, c, title, kind, train, test, trainOk, sweet }) => {
  const s = useScene(id);
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag={tag} c={c} t={title} />
      </Pop>
      <Pop x={540} y={600} at={4}>
        <Panel w={1000} h={440} color={c}>
          <Fit kind={kind} c={c} at={s.sent(1).from} w={760} />
        </Panel>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 870, display: "flex", justifyContent: "center", gap: 26 }}>
        <Side at={s.cueS(1, "training") - 4}><Panel w={440} h={150} color={trainOk ? C.green : C.red} style={{ gap: 4 }}><Txt size={30} font="body" color={C.dim}>training</Txt><Txt size={44} color={trainOk ? C.green : C.red}>{train}</Txt></Panel></Side>
        <Side at={s.cueS(1, "test") - 4}><Panel w={440} h={150} color={C.red} style={{ gap: 4 }}><Txt size={30} font="body" color={C.dim}>test</Txt><Txt size={44} color={C.red}>{test}</Txt></Panel></Side>
      </div>
      {sweet ? (
        <Pop x={540} y={1120} at={s.sent(2).from - 4}>
          <Panel w={1000} h={190} color={C.green} style={{ flexDirection: "row", gap: 24 }}>
            <Fit kind="good" c={C.green} at={s.sent(2).from} w={230} />
            <Txt size={36}>sweet spot: follows the <span style={{ color: C.green }}>real pattern</span></Txt>
          </Panel>
        </Pop>
      ) : null}
    </AbsoluteFill>
  );
};
export const S3: React.FC = () => <FitScene id="s3" tag="HIGH BIAS" c={BC} title={<>too <span style={{ color: BC }}>simple</span> → underfits</>} kind="line" train="bad ✗" test="bad ✗" trainOk={false} />;
export const S4: React.FC = () => <FitScene id="s4" tag="HIGH VARIANCE" c={VC} title={<>too <span style={{ color: VC }}>complex</span> → overfits</>} kind="wiggle" train="great ✓" test="bad ✗" trainOk sweet />;

// SCENE 5 — STUDENTS: barely studies (bias) vs memorises last year's paper (variance)
export const S5: React.FC = () => {
  const s = useScene("s5");
  const card = (icon: string, t: string, l1: string, l2: string, k: string, c: string, at: number) => (
    <Side at={at}>
      <Panel w={480} h={640} color={c} style={{ gap: 16 }}>
        <div style={{ fontSize: 120 }}>{icon}</div>
        <Txt size={40} style={{ textAlign: "center", whiteSpace: "normal", width: 420 }}>{t}</Txt>
        <Txt size={30} font="body" color={C.dim} style={{ textAlign: "center", whiteSpace: "normal", width: 420 }}>{l1}</Txt>
        <Txt size={30} font="body" color={C.dim} style={{ textAlign: "center", whiteSpace: "normal", width: 420 }}>{l2}</Txt>
        <div style={{ padding: "10px 24px", borderRadius: 999, background: c, fontFamily: F, fontWeight: 800, fontSize: 36, color: C.ink }}>{k}</div>
      </Panel>
    </Side>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE STUDENT ANALOGY" c={C.green} t={<>two students, one <span style={{ color: C.green }}>exam</span> 📝</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 26 }}>
        {card("😴", "barely studies", "a little wrong", "on everything", "HIGH BIAS", BC, s.sent(1).from - 4)}
        {card("🤓", "memorizes last year's paper", "perfect on old questions", "fails new ones", "HIGH VARIANCE", VC, s.sent(2).from - 4)}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 6 — DIAGNOSE: train vs test bars for 3 models → verdicts
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const R = [
    { tr: 60, te: 58, v: "HIGH BIAS", c: BC, at: s.sent(1).from },
    { tr: 99, te: 60, v: "HIGH VARIANCE", c: VC, at: s.sent(2).from },
    { tr: 92, te: 90, v: "JUST RIGHT ✓", c: C.green, at: s.sent(3).from },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="HOW TO SPOT THEM" c={C.yellow} t={<>compare <span style={{ color: C.green }}>train</span> vs <span style={{ color: C.red }}>test</span></>} />
      </Pop>
      {R.map((r, i) => {
        const p = ease(frame, [r.at, r.at + 16], [0, 1]);
        const b = (l: string, v: number, c: string) => (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 80, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, color: C.dim }}>{l}</div>
            <div style={{ width: 420, height: 40, borderRadius: 10, background: alpha(C.text, 0.1), overflow: "hidden" }}><div style={{ width: `${v * p}%`, height: "100%", background: c }} /></div>
            <div style={{ width: 80, fontFamily: F, fontWeight: 800, fontSize: 36, color: c }}>{Math.round(v * p)}</div>
          </div>
        );
        return (
          <Pop key={r.v} x={540} y={470 + i * 240} at={r.at - 4}>
            <div style={{ width: 1000, height: 210, boxSizing: "border-box", borderRadius: 26, background: "rgba(14,24,64,0.88)", border: `4px solid ${alpha(r.c, 0.7)}`, display: "flex", alignItems: "center", gap: 20, padding: "0 26px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>{b("train", r.tr, C.green)}{b("test", r.te, C.red)}</div>
              <div style={{ flex: 1, opacity: ease(frame, [r.at + 20, r.at + 28], [0, 1]), textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 36, color: r.c }}>{r.v}</div>
            </div>
          </Pop>
        );
      })}
    </AbsoluteFill>
  );
};

// SCENE 7 — TRADE-OFF: bias ↓, variance ↑ with complexity; total error U-curve, minimum in the middle
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const A = s.sent(0).from, M = s.sent(1).from;
  const grow = 820 * ease(frame, [A + 10, A + 70], [0, 1]);
  const bias = (x: number) => 20 + 300 * Math.exp(-x / 200);
  const vari = (x: number) => 20 + 300 * Math.exp(-(820 - x) / 200);
  const tot = (x: number) => bias(x) + vari(x);
  const path = (f: (x: number) => number) => Array.from({ length: 83 }, (_, i) => i * 10).filter((x) => x <= grow).map((x, i) => `${i ? "L" : "M"}${40 + x} ${Math.max(40, 420 - f(x))}`).join(" ");
  const minX = 410;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE TRADE-OFF" c={C.green} t={<><span style={{ color: BC }}>bias ↓</span> while <span style={{ color: VC }}>variance ↑</span></>} />
      </Pop>
      <Pop x={540} y={720} at={4}>
        <Panel w={1000} h={640} color={C.green}>
          <svg width={920} height={560} viewBox="0 0 900 480">
            <line x1={40} y1={430} x2={880} y2={430} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
            <text x={870} y={465} textAnchor="end" fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.dim}>model complexity →</text>
            <text x={50} y={30} fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.dim}>error ↑</text>
            <path d={path(bias)} stroke={BC} strokeWidth={6} fill="none" />
            <path d={path(vari)} stroke={VC} strokeWidth={6} fill="none" />
            <path d={path(tot)} stroke={C.text} strokeWidth={8} fill="none" />
            <text x={70} y={130} fontFamily={F} fontWeight={800} fontSize={30} fill={BC}>bias</text>
            <text x={860} y={130} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={30} fill={VC}>variance</text>
            <g opacity={ease(frame, [M - 4, M + 6], [0, 1])}>
              <line x1={40 + minX} y1={60} x2={40 + minX} y2={430} stroke={C.green} strokeWidth={5} strokeDasharray="12 8" />
              <text x={40 + minX} y={50} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={32} fill={C.green}>sweet spot ✓</text>
              <text x={40 + minX + 14} y={230} fontFamily={F} fontWeight={800} fontSize={28} fill={C.text}>total error</text>
            </g>
            <text x={120} y={415} fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={BC} opacity={ease(frame, [A + 40, A + 50], [0, 1])}>underfit</text>
            <text x={760} y={415} fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={VC} opacity={ease(frame, [A + 60, A + 70], [0, 1])}>overfit</text>
          </svg>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — FIXES: high bias (more complex · more features · less regularization) vs high variance (more data · regularization · simpler · bagging)
export const S8: React.FC = () => {
  const s = useScene("s8");
  const col = (k: string, c: string, icon: string, items: string[], at: number) => (
    <Side at={at}>
      <Panel w={480} h={720} color={c} style={{ gap: 18, justifyContent: "flex-start", paddingTop: 30 }}>
        <div style={{ fontSize: 80 }}>{icon}</div>
        <Txt size={42} color={c} glow>{k}</Txt>
        {items.map((t, i) => (
          <div key={t} style={{ width: 420, display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 16, background: "rgba(10,14,40,0.6)" }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, background: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 26, color: C.ink }}>{i + 1}</div>
            <Txt size={30} font="body">{t}</Txt>
          </div>
        ))}
      </Panel>
    </Side>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="HOW TO FIX EACH" c={C.red} t={<>the <span style={{ color: C.red }}>fix</span> depends on the problem</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 26 }}>
        {col("HIGH BIAS", BC, "📈", ["more complex model", "add more features", "less regularization"], s.cueS(0, "bias:") - 4)}
        {col("HIGH VARIANCE", VC, "🛡️", ["get more data", "add regularization", "simpler model", "bagging (random forest)"], s.sent(1).from - 4)}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 9 — THE PERFECT ANSWER (save)
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const R = [
    { k: "BIAS", t: "too simple → underfits", c: BC, w: "Bias" },
    { k: "VARIANCE", t: "too sensitive → overfits", c: VC, w: "Variance" },
    { k: "99 / 60", t: "big train–test gap = high variance", c: C.yellow, w: "99" },
    { k: "FIX", t: "more data · regularization · simpler model", c: C.green, w: "fix" },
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
                <div style={{ width: 220, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>{r.k}</div>
                <Txt size={36} font="body" style={{ whiteSpace: "normal", width: 680, lineHeight: 1.25 }}>{r.t}</Txt>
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
        chips={[{ l: "Bias = underfit", c: BC }, { l: "Variance = overfit", c: VC }]} />
    </AbsoluteFill>
  );
};
