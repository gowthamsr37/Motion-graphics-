// Myth buster: 5 p-value myths. Coin example: 9 heads in 10 → p ≈ 1%.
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
const MythStamp: React.FC<{ at: number; y: number; text?: string }> = ({ at, y, text = "WRONG ❌" }) => <Stamp at={at} text={text} x={830} y={y} size={56} />;
const BINOM = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1];

// SCENE 1 — HOOK: "p = 0.03 → 3% chance you're wrong?" → MYTH ❌ → 5 myths
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const W = s.cueS(1, "Wrong.");
  return (
    <AbsoluteFill>
      <Pop x={540} y={210} at={-30}>
        <Pill color={C.yellow} size={32} solid>💥 MYTH BUSTER · P-VALUE</Pill>
      </Pop>
      <Pop x={540} y={560} at={-30}>
        <Panel w={1000} h={520} color={C.violet} style={{ gap: 14 }}>
          <Txt size={34} font="body" color={C.dim}>your test result</Txt>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 190, color: C.violet, textShadow: glowText(C.violet, 0.6), transform: `scale(${1 + 0.03 * Math.sin(frame * 0.15)})`, lineHeight: 1 }}>p = 0.03</div>
          <Txt size={60}>→ <span style={{ color: C.yellow }}>3% chance</span> you're wrong? 🤔</Txt>
        </Panel>
      </Pop>
      <Stamp at={W} text="MYTH ❌" y={620} size={110} />
      <Pop x={540} y={1000} at={s.cueS(1, "researchers,") - 4}>
        <Txt size={44}>most people, <span style={{ color: C.red }}>even researchers</span>, misread it</Txt>
      </Pop>
      <Pop x={540} y={1130} at={s.cueS(1, "burst") - 4}>
        <Pill color={C.green} size={40} solid>LET'S BURST 5 MYTHS 💥</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — WHAT IT REALLY IS: 9 heads in 10 → fair-coin histogram → tail (9 or 10 heads) ≈ 1% = the p-value
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const C0 = s.cueS(0, "coin");
  const H = s.sent(1).from;
  const P = s.cueS(1, "That");
  const mx = 252;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHAT A P-VALUE REALLY IS" c={C.cyan} t={<>🪙 heads <span style={{ color: C.yellow }}>9</span> times out of 10, rigged?</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 12 }}>
        {Array.from({ length: 10 }, (_, i) => {
          const p = ease(frame, [C0 + i * 3, C0 + i * 3 + 6], [0, 1]);
          const t = i === 6;
          return <div key={i} style={{ width: 76, height: 76, borderRadius: 38, background: t ? alpha(C.text, 0.25) : C.yellow, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 36, color: t ? C.text : C.ink, opacity: p, transform: `scale(${0.4 + 0.6 * p}) rotateY(${(1 - p) * 180}deg)` }}>{t ? "T" : "H"}</div>;
        })}
      </div>
      <Pop x={540} y={800} at={H - 4}>
        <Panel w={1000} h={560} color={C.cyan} style={{ gap: 6 }}>
          <Txt size={30} font="body" color={C.dim}>if the coin is FAIR: heads in 10 flips</Txt>
          <svg width={900} height={420} viewBox="0 0 900 420">
            {BINOM.map((v, k) => {
              const hgt = Math.max(v / mx * 300, 10) * ease(frame, [H + k * 2, H + k * 2 + 10], [0, 1]);
              const tail = k >= 9;
              const lit = tail && frame >= P - 4;
              return (
                <g key={k}>
                  <rect x={40 + k * 76} y={340 - hgt} width={60} height={hgt} rx={6} fill={lit ? C.red : alpha(C.cyan, 0.75)} />
                  <text x={70 + k * 76} y={375} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill={C.dim}>{k}</text>
                </g>
              );
            })}
            <g opacity={ease(frame, [P - 4, P + 6], [0, 1])}>
              <rect x={40 + 9 * 76 - 10} y={250} width={2 * 76 + 4} height={100} rx={14} fill={alpha(C.red, 0.15)} stroke={C.red} strokeWidth={4} strokeDasharray="10 6" />
              <text x={760} y={200} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.red}>≈ 1%</text>
              <text x={760} y={240} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={28} fill={C.red}>= p-value</text>
            </g>
          </svg>
        </Panel>
      </Pop>
      <Pop x={540} y={1150} at={s.sent(2).from - 4}>
        <Pill color={C.yellow} size={30} solid>NOTHING SPECIAL? HOW SURPRISING IS YOUR DATA</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// MYTH TEMPLATE: myth card (red) on sentence 0 → WRONG on sentence 1 → a visual + the fact
const MythScene: React.FC<{ id: `s${number}`; n: number; myth: React.ReactNode; fact: React.ReactNode; visual: React.ReactNode; wrongTok?: string }> = ({ id, n, myth, fact, visual, wrongTok = "Wrong." }) => {
  const s = useScene(id);
  const W = s.cueS(1, wrongTok);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ padding: "10px 26px", borderRadius: 999, background: C.red, fontFamily: F, fontWeight: 800, fontSize: 34, color: C.ink }}>MYTH {n}</div>
          <div style={{ display: "flex", gap: 8 }}>{[1, 2, 3, 4, 5].map((k) => <div key={k} style={{ width: k === n ? 40 : 16, height: 16, borderRadius: 8, background: k === n ? C.red : k < n ? alpha(C.green, 0.8) : alpha(C.text, 0.2) }} />)}</div>
        </div>
      </Pop>
      <Pop x={540} y={490} at={s.sent(0).from - 4}>
        <div style={{ width: 1000, padding: "26px 30px", boxSizing: "border-box", borderRadius: 26, background: alpha(C.red, 0.13), border: `4px solid ${C.red}`, textAlign: "center" }}>
          <Txt size={44} style={{ whiteSpace: "normal", lineHeight: 1.25 }}>“{myth}”</Txt>
        </div>
      </Pop>
      <MythStamp at={W} y={372} />
      <Pop x={540} y={800} at={W + 6}>{visual}</Pop>
      <Pop x={540} y={1140} at={W + 16}>
        <div style={{ width: 1000, padding: "20px 28px", boxSizing: "border-box", borderRadius: 24, background: alpha(C.green, 0.15), border: `4px solid ${C.green}`, display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ padding: "6px 16px", borderRadius: 12, background: C.green, fontFamily: F, fontWeight: 800, fontSize: 26, color: C.ink }}>FACT</div>
          <Txt size={34} style={{ whiteSpace: "normal", width: 800, lineHeight: 1.25 }}>{fact}</Txt>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};
const VBox: React.FC<{ children: React.ReactNode; c?: string; h?: number }> = ({ children, c = C.cyan, h = 380 }) => <Panel w={1000} h={h} color={c} style={{ gap: 14 }}>{children}</Panel>;

export const S3: React.FC = () => (
  <MythScene id="s3" n={1} myth={<>p = 0.03 → <span style={{ color: C.red }}>3% chance the null is true</span></>}
    fact={<>p assumes the null <span style={{ color: C.green }}>is true</span>, so it can't give the chance that it's true</>}
    visual={<VBox><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}><Chip t="① assume: null is TRUE" c={C.cyan} size={38} /><Txt size={44}>↓</Txt><Chip t="② how surprising is the data?" c={C.yellow} size={38} /></div><Txt size={36} color={C.red}>✗ P(null is true) is never computed</Txt></VBox>} />
);
export const S4: React.FC = () => (
  <MythScene id="s4" n={2} wrongTok="wrong." myth={<>p = 0.03 → <span style={{ color: C.red }}>97% chance the result is real</span></>}
    fact={<>same mistake, flipped: 1 − p is <span style={{ color: C.green }}>not</span> the chance you're right</>}
    visual={<VBox><div style={{ display: "flex", alignItems: "center", gap: 30, fontFamily: F, fontWeight: 800, fontSize: 90 }}><span style={{ color: C.violet }}>3%</span><span style={{ color: C.dim, fontSize: 70 }}>⇄</span><span style={{ color: C.red, textDecoration: "line-through" }}>97%</span></div><Txt size={36} font="body">flipping it doesn't make it right</Txt></VBox>} />
);
export const S5: React.FC = () => (
  <MythScene id="s5" n={3} myth={<>smaller p = <span style={{ color: C.red }}>bigger effect</span></>}
    fact={<>p depends on <span style={{ color: C.green }}>sample size</span>: huge samples make tiny effects “significant”</>}
    visual={<div style={{ display: "flex", gap: 26 }}>
      <Panel w={480} h={380} color={C.orange} style={{ gap: 10 }}><div style={{ fontSize: 70 }}>🔘</div><Txt size={34}>new button</Txt><Txt size={30} font="body" color={C.dim}>1,000,000 users</Txt><Txt size={40} color={C.orange}>+0.1% sign-ups</Txt></Panel>
      <Panel w={480} h={380} color={C.violet} style={{ gap: 10 }}><Txt size={34} font="body" color={C.dim}>p-value</Txt><Txt size={90} color={C.violet} glow>0.0001</Txt><Txt size={32} color={C.red}>tiny effect, tiny p</Txt></Panel>
    </div>} />
);
export const S6: React.FC = () => (
  <MythScene id="s6" n={4} myth={<>p &gt; 0.05 <span style={{ color: C.red }}>proves there's no effect</span></>}
    fact={<>it only means <span style={{ color: C.green }}>not enough evidence</span>: maybe the sample was too small</>}
    visual={<VBox c={C.yellow}><div style={{ display: "flex", alignItems: "center", gap: 30 }}><div style={{ fontSize: 100 }}>🔍</div><div><Txt size={44}>only 20 people tested</Txt><Txt size={36} color={C.yellow}>absence of evidence ≠ evidence of absence</Txt></div></div></VBox>} />
);
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const X = (p: number) => 60 + ((p - 0.04) / 0.02) * 780;
  const vis = (
    <VBox c={C.violet}>
      <svg width={900} height={240} viewBox="0 0 900 240">
        <line x1={60} y1={120} x2={840} y2={120} stroke={alpha(C.text, 0.5)} strokeWidth={4} />
        <line x1={X(0.05)} y1={50} x2={X(0.05)} y2={190} stroke={C.red} strokeWidth={5} strokeDasharray="10 8" />
        <text x={X(0.05)} y={40} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={C.red}>0.05 “line”</text>
        {[{ p: 0.049, c: C.green, t: "0.049 ✓ significant?" }, { p: 0.051, c: C.orange, t: "0.051 ✗ not?" }].map((m, i) => (
          <g key={m.t} opacity={ease(frame, [s.cueS(1, i ? "0.051" : "0.049") - 4, s.cueS(1, i ? "0.051" : "0.049") + 6], [0, 1])}>
            <circle cx={X(m.p)} cy={120} r={18} fill={m.c} />
            <text x={X(m.p) + (i ? 30 : -30)} y={i ? 185 : 85} textAnchor={i ? "start" : "end"} fontFamily={F} fontWeight={800} fontSize={30} fill={m.c}>{m.t}</text>
          </g>
        ))}
        {[0.04, 0.06].map((p) => <text key={p} x={X(p)} y={225} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill={C.dim}>{p}</text>)}
      </svg>
      <Txt size={36}>almost the <span style={{ color: C.yellow }}>same evidence</span></Txt>
    </VBox>
  );
  return <MythScene id="s7" n={5} myth={<>0.05 is a <span style={{ color: C.red }}>magic line</span></>} fact={<>0.05 is just a <span style={{ color: C.green }}>convention</span>, not a law of nature</>} visual={vis} />;
};

// SCENE 8 — HOW TO USE IT: p-value + effect size + confidence interval → "does it matter in real life?"
export const S8: React.FC = () => {
  const s = useScene("s8");
  const R = [
    { k: "p-value", d: "how surprising is the data", c: C.violet, w: "p-value" },
    { k: "effect size", d: "how big is the change", c: C.orange, w: "effect" },
    { k: "confidence interval", d: "the plausible range", c: C.cyan, w: "confidence" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="HOW TO USE IT RIGHT" c={C.green} t={<>never report p <span style={{ color: C.green }}>alone</span></>} />
      </Pop>
      {R.map((r, i) => (
        <Pop key={r.k} x={540} y={460 + i * 190} at={s.cueS(0, r.w) - 4}>
          <Panel w={1000} h={165} color={r.c} style={{ flexDirection: "row", justifyContent: "flex-start", gap: 26, padding: "0 30px" }}>
            <div style={{ width: 400, padding: "12px 0", textAlign: "center", borderRadius: 16, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 38, color: C.ink }}>{r.k}</div>
            <Txt size={36}>{r.d}</Txt>
          </Panel>
        </Pop>
      ))}
      <Pop x={540} y={1060} at={s.sent(1).from - 4}>
        <Pill color={C.yellow} size={38} solid>🤔 DOES IT MATTER IN REAL LIFE?</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — SUMMARY (save)
export const S9: React.FC = () => {
  const s = useScene("s9");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Txt size={56} color={C.yellow} glow>REMEMBER THIS</Txt>
      </Pop>
      <Pop x={540} y={520} at={s.sent(0).from + 4}>
        <Panel w={1000} h={300} color={C.green} style={{ gap: 10 }}>
          <div style={{ padding: "6px 22px", borderRadius: 999, background: C.green, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>P-VALUE ✓</div>
          <Txt size={42} style={{ textAlign: "center", whiteSpace: "normal", width: 920, lineHeight: 1.25 }}>how surprising your data is, <span style={{ color: C.green }}>if nothing special were going on</span></Txt>
        </Panel>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 24 }}>
        <Side at={s.cueS(1, "chance") - 4}><Chip t="✗ the chance you're wrong" c={C.red} size={36} /></Side>
        <Side at={s.cueS(1, "size") - 4}><Chip t="✗ the size of the effect" c={C.red} size={36} /></Side>
      </div>
      <Pop x={540} y={1000} at={s.cueS(1, "Save") - 4}>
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
        chips={[{ l: "p ≠ chance you're wrong", c: C.red }, { l: "p ≠ effect size", c: C.orange }]} />
    </AbsoluteFill>
  );
};
