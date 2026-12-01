// ML Interview (unnumbered) — Explain multicollinearity (the answer that gets you selected).
// Running example: predicting salary from experience and age.
// S1 hook (rejected → the answer) · S2 what it is · S3 the sofa analogy · S4 why it's a problem (wrong sign, flipping,
// insignificant) · S5 the twist (predictions fine) · S6 detect (heatmap + VIF) · S7 fix (4 ways) · S8 the perfect
// answer (save) · S9 quiz (VIF 12 → serious) + end card.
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

const Stamp: React.FC<{ at: number; text: string; x?: number; y: number; c?: string; size?: number }> = ({ at, text, x = 540, y, c = C.red, size = 90 }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at - 3, at + 4], [0, 1]);
  if (frame < at - 3) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(-8deg) scale(${2 - p})`, opacity: p, padding: "12px 40px", border: `8px solid ${c}`, borderRadius: 20, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: size, color: c, background: "rgba(10,14,40,0.9)", textShadow: glowText(c, 0.5), whiteSpace: "nowrap", zIndex: 5 }}>{text}</div>;
};
const Head: React.FC<{ tag: string; c: string; t: React.ReactNode }> = ({ tag, c, t }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div style={{ padding: "8px 22px", borderRadius: 999, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, letterSpacing: "0.16em", color: C.ink }}>{tag}</div>
    <Txt size={54} style={{ textAlign: "center" }}>{t}</Txt>
  </div>
);
const FeatChip: React.FC<{ t: string; c: string }> = ({ t, c }) => (
  <div style={{ padding: "16px 30px", borderRadius: 18, background: alpha(c, 0.2), border: `4px solid ${c}`, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 44, color: C.text, whiteSpace: "nowrap" }}>{t}</div>
);

// SCENE 1 — HOOK: interviewer card → candidate bubble "it's when features are correlated?" → REJECTED → the answer
// that gets you selected: WHAT · WHY · DETECT · FIX → save
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const CH = [{ t: "WHAT", w: "what", c: C.cyan }, { t: "WHY", w: "why", c: C.orange }, { t: "DETECT", w: "detect", c: C.green }, { t: "FIX", w: "fix", c: C.violet }];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={470} at={0}>
          <Panel w={980} h={280} color={C.cyan} style={{ gap: 10 }}>
            <Txt size={34} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 64, color: C.text, textAlign: "center", lineHeight: 1.1 }}>“Explain <span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>multicollinearity</span>.”</div>
          </Panel>
        </Pop>
        <Pop x={540} y={820} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 46, color: "#0A1A3A", whiteSpace: "nowrap" }}>
              uh… it's when features<br />are correlated?
            </div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={840} size={110} />
        <Pop x={540} y={1110} at={REJ + 10}>
          <Txt size={40} font="body" color={C.dim}>too short · no why · no how</Txt>
        </Pop>
      </div>
      {frame >= ANS - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={480} at={ANS}>
            <div style={{ textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, lineHeight: 1.05, whiteSpace: "nowrap" }}>
              <div style={{ fontSize: 50, color: C.text }}>the answer that gets you</div>
              <div style={{ fontSize: 110, color: C.green, textShadow: glowText(C.green, 0.6) }}>SELECTED ✓</div>
            </div>
          </Pop>
          <div style={{ position: "absolute", left: 60, right: 60, top: 640, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
            {CH.map((k, i) => {
              const p = ease(frame, [s.cueS(2, k.w) - 4, s.cueS(2, k.w) + 4], [0, 1]);
              return (
                <div key={k.t} style={{ opacity: p, transform: `scale(${0.6 + 0.4 * p})`, height: 170, borderRadius: 26, background: alpha(k.c, 0.2), border: `4px solid ${k.c}`, boxShadow: `0 0 26px ${alpha(k.c, 0.4)}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
                  <div style={{ width: 70, height: 70, borderRadius: 35, background: k.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 40, color: C.ink }}>{i + 1}</div>
                  <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 56, color: C.text }}>{k.t}</div>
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

// SCENE 2 — WHAT IT IS: the definition; sq ft = sq m; experience ↗ age ↗ (a rising scatter)
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const A = s.cueS(1, "feet");
  const B = s.cueS(1, "experience");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="1 · WHAT IT IS" c={C.cyan} t={<>multi<span style={{ color: C.cyan }}>collinearity</span></>} />
      </Pop>
      <Pop x={540} y={470} at={s.cueS(0, "strongly") - 6}>
        <Panel w={980} h={200} color={C.cyan}>
          <Txt size={40} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 900, lineHeight: 1.25 }}>input features <span style={{ color: C.cyan }}>strongly related to each other</span>: they carry the <span style={{ color: C.yellow }}>same information</span></Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={690} at={A - 4}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <FeatChip t="area (sq ft)" c={C.orange} />
          <Txt size={70} color={C.yellow}>=</Txt>
          <FeatChip t="area (sq m)" c={C.orange} />
        </div>
      </Pop>
      <Pop x={540} y={980} at={B - 4}>
        <Panel w={980} h={330} color={C.violet} style={{ flexDirection: "row", gap: 30 }}>
          <svg width={360} height={260} viewBox="0 0 360 260">
            <line x1={30} y1={230} x2={340} y2={230} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
            <line x1={30} y1={230} x2={30} y2={20} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
            {Array.from({ length: 14 }, (_, i) => { const x = 50 + i * 20; const y = 215 - i * 13 + ((i * 37) % 23) - 11; return <circle key={i} cx={x} cy={y} r={8} fill={C.violet} opacity={ease(frame, [B + i * 2, B + i * 2 + 4], [0, 1])} />; })}
            <text x={335} y={252} textAnchor="end" fontFamily={theme.fonts.body} fontWeight={700} fontSize={20} fill={C.dim}>experience →</text>
            <text x={40} y={22} fontFamily={theme.fonts.body} fontWeight={700} fontSize={20} fill={C.dim}>age ↑</text>
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Txt size={44}>experience ↗</Txt>
            <Txt size={44}>age ↗</Txt>
            <Txt size={32} font="body" color={C.violet}>they rise together</Txt>
          </div>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — THE SOFA: two stick figures carry a sofa; "? %" over each; then two features → the model can't split credit
const Stick: React.FC<{ x: number; c: string }> = ({ x, c }) => (
  <g stroke={c} strokeWidth={8} strokeLinecap="round" fill="none">
    <circle cx={x} cy={70} r={26} fill={alpha(c, 0.25)} />
    <path d={`M${x} 96 V190 M${x} 190 L${x - 30} 260 M${x} 190 L${x + 30} 260 M${x} 125 L${x + (x < 400 ? 70 : -70)} 115`} />
  </g>
);
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const L = s.cueS(0, "lifted");
  const bob = Math.sin(frame * 0.25) * 6;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Txt size={52}>two friends carry a <span style={{ color: C.orange }}>sofa</span></Txt>
      </Pop>
      <Pop x={540} y={560} at={4}>
        <svg width={800} height={330} viewBox="0 0 800 330">
          <g transform={`translate(0 ${bob})`}>
            <rect x={210} y={70} width={380} height={70} rx={18} fill={C.orange} />
            <rect x={190} y={40} width={50} height={110} rx={14} fill="#C2410C" />
            <rect x={560} y={40} width={50} height={110} rx={14} fill="#C2410C" />
          </g>
          <Stick x={140} c={C.cyan} />
          <Stick x={660} c={C.green} />
          <g opacity={ease(frame, [L - 4, L + 6], [0, 1])}>
            <text x={140} y={22} textAnchor="middle" fontFamily={theme.fonts.display} fontWeight={800} fontSize={40} fill={C.yellow}>? %</text>
            <text x={660} y={22} textAnchor="middle" fontFamily={theme.fonts.display} fontWeight={800} fontSize={40} fill={C.yellow}>? %</text>
          </g>
        </svg>
      </Pop>
      <Pop x={540} y={810} at={L - 2}>
        <Txt size={42} font="body">the sofa moved… <span style={{ color: C.yellow }}>who lifted more?</span></Txt>
      </Pop>
      <Pop x={540} y={1030} at={s.sent(1).from - 4}>
        <Panel w={980} h={230} color={C.red} style={{ gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <FeatChip t="experience" c={C.cyan} />
            <Txt size={44}>+</Txt>
            <FeatChip t="age" c={C.green} />
          </div>
          <Txt size={36} font="body">model <span style={{ color: C.red }}>can't separate their effects</span></Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — WHY IT'S A PROBLEM: coefficient table (experience −Rs 40,000 ✗, age +Rs 95,000), then a flip after removing
// a few rows, then p-values that look insignificant
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s4");
  const RED = s.cueS(1, "reduces");
  const STOLE = s.cueS(1, "stole");
  const FLIP = s.cueS(2, "flip");
  const INS = s.cueS(2, "insignificant.");
  const flipped = frame >= FLIP;
  const shake = frame >= RED && frame < RED + 20 ? Math.sin(frame * 2) * 6 : 0;
  const row = (name: string, v: string, c: string, bad: boolean, hl: boolean) => (
    <div style={{ width: 860, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 26px", borderRadius: 18, background: bad ? alpha(C.red, 0.2) : "rgba(255,255,255,0.05)", border: `3px solid ${bad ? C.red : hl ? C.yellow : alpha(C.text, 0.15)}` }}>
      <Txt size={42}>{name}</Txt>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Txt size={48} font="mono" color={c}>{v}</Txt>
        {bad ? <Txt size={44} color={C.red}>✗</Txt> : null}
      </div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="2 · WHY IT'S A PROBLEM" c={C.orange} t={<>salary ~ <span style={{ color: C.cyan }}>experience</span> + <span style={{ color: C.green }}>age</span></>} />
      </Pop>
      <Pop x={540} y={600} at={RED - 6}>
        <Panel w={980} h={300} color={C.orange} style={{ gap: 14 }}>
          <Txt size={26} font="body" color={C.dim} style={{ letterSpacing: "0.14em" }}>{flipped ? "SAME DATA, MINUS 5 ROWS" : "EFFECT OF +1 YEAR ON SALARY"}</Txt>
          <div style={{ transform: `translateX(${shake}px)` }}>{row("experience", flipped ? "+Rs 30,000" : "−Rs 40,000", flipped ? C.green : C.red, !flipped, false)}</div>
          {row("age", flipped ? "+Rs 25,000" : "+Rs 95,000", C.green, false, frame >= STOLE - 4 && !flipped)}
        </Panel>
      </Pop>
      <Pop x={540} y={810} at={STOLE - 4} out={FLIP - 6}>
        <Pill color={C.yellow} size={32}>age "stole" experience's credit</Pill>
      </Pop>
      <Pop x={540} y={810} at={FLIP - 2}>
        <Pill color={C.red} size={34} solid>COEFFICIENTS FLIP: UNSTABLE</Pill>
      </Pop>
      <Pop x={540} y={1040} at={INS - 8}>
        <Panel w={980} h={250} color={C.red} style={{ gap: 12 }}>
          <Txt size={30} font="body" color={C.dim}>standard errors blow up</Txt>
          <div style={{ display: "flex", gap: 24 }}>
            {[["experience", "p = 0.41"], ["age", "p = 0.38"]].map(([n, p]) => (
              <div key={n} style={{ padding: "12px 22px", borderRadius: 16, background: alpha(C.red, 0.18), border: `3px solid ${C.red}`, textAlign: "center" }}>
                <Txt size={32}>{n}</Txt>
                <Txt size={34} font="mono" color={C.red}>{p}</Txt>
              </div>
            ))}
          </div>
          <Txt size={32} color={C.red}>important features look insignificant</Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 5 — THE TWIST: predictions ✓ (R² 0.92) vs coefficients ✗ → breaks interpretation, not prediction
export const S5: React.FC = () => {
  const s = useScene("s5");
  const ACC = s.cueS(1, "accurate.");
  return (
    <AbsoluteFill>
      <Pop x={540} y={260} at={0}>
        <Pill color={C.yellow} size={40} solid>THE TWIST INTERVIEWERS LOVE</Pill>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center", gap: 30 }}>
        <Pop x={0} y={0} at={ACC - 6} anchor="left" style={{ position: "relative", transform: "none" }}>
          <Panel w={460} h={380} color={C.green} style={{ gap: 10 }}>
            <Txt size={34} font="body" color={C.dim}>predictions</Txt>
            <Txt size={84} color={C.green} glow>✓</Txt>
            <Txt size={44}>R² = 0.92</Txt>
            <Txt size={30} font="body">still accurate</Txt>
          </Panel>
        </Pop>
        <Pop x={0} y={0} at={s.cueS(1, "interpretation,") - 6} anchor="left" style={{ position: "relative", transform: "none" }}>
          <Panel w={460} h={380} color={C.red} style={{ gap: 10 }}>
            <Txt size={34} font="body" color={C.dim}>coefficients</Txt>
            <Txt size={84} color={C.red} glow>✗</Txt>
            <Txt size={44}>can't trust</Txt>
            <Txt size={30} font="body">which feature matters?</Txt>
          </Panel>
        </Pop>
      </div>
      <Pop x={540} y={950} at={s.cueS(1, "interpretation,") + 6}>
        <Panel w={980} h={170} color={C.yellow}>
          <Txt size={44}>breaks <span style={{ color: C.red }}>interpretation</span>, not <span style={{ color: C.green }}>prediction</span></Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 6 — DETECT: a correlation heatmap with one hot pair (0.94), then VIF bars with the 5 / 10 lines
const FEATS = ["exp", "age", "degree", "city"];
const CORR = [[1, 0.94, 0.21, 0.08], [0.94, 1, 0.18, 0.05], [0.21, 0.18, 1, 0.12], [0.08, 0.05, 0.12, 1]];
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const HM = s.cueS(0, "heatmap.");
  const W = s.cueS(0, "0.8");
  const V = s.cueS(1, "VIF,");
  const top = 1 - ease(frame, [V - 8, V], [0, 1]);
  const VIF = [{ n: "experience", v: 9.6 }, { n: "age", v: 9.1 }, { n: "degree", v: 1.3 }, { n: "city", v: 1.1 }];
  const Y = (v: number) => 440 - (Math.min(v, 14) / 14) * 400;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="3 · HOW TO DETECT IT" c={C.green} t={top > 0.5 ? <>correlation <span style={{ color: C.green }}>heatmap</span></> : <><span style={{ color: C.green }}>VIF</span> · variance inflation factor</>} />
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={720} at={HM - 6}>
          <div style={{ display: "grid", gridTemplateColumns: "120px repeat(4, 170px)", gap: 8 }}>
            <div />
            {FEATS.map((f) => <div key={f} style={{ textAlign: "center", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, color: C.dim }}>{f}</div>)}
            {CORR.map((r, i) => (
              <React.Fragment key={i}>
                <div style={{ display: "flex", alignItems: "center", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, color: C.dim }}>{FEATS[i]}</div>
                {r.map((v, j) => {
                  const hot = v > 0.8 && i !== j;
                  return (
                    <div key={j} style={{ height: 110, borderRadius: 14, background: i === j ? alpha(C.text, 0.12) : alpha(hot ? C.red : C.cyan, 0.1 + v * 0.6), border: hot && frame >= W - 4 ? `4px solid ${C.yellow}` : "4px solid transparent", boxShadow: hot && frame >= W - 4 ? `0 0 24px ${C.yellow}` : undefined, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 36, color: C.text }}>{v.toFixed(2)}</div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </Pop>
        <Pop x={540} y={1150} at={W - 4}>
          <Pill color={C.yellow} size={32}>pairs above 0.8 = warning</Pill>
        </Pop>
      </div>
      {frame >= V - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={760} at={V}>
            <Panel w={980} h={620} color={C.green}>
              <svg width={900} height={520} viewBox="0 0 900 520">
                <line x1={60} y1={440} x2={880} y2={440} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
                {[{ v: 5, c: C.yellow, t: "5 · take a look", w: "5," }, { v: 10, c: C.red, t: "10 · serious", w: "10," }].map((l) => (
                  <g key={l.v} opacity={ease(frame, [s.cueS(1, l.w) - 4, s.cueS(1, l.w) + 4], [0, 1])}>
                    <line x1={60} y1={Y(l.v)} x2={880} y2={Y(l.v)} stroke={l.c} strokeWidth={4} strokeDasharray="12 8" />
                    <text x={875} y={Y(l.v) - 12} textAnchor="end" fontFamily={theme.fonts.body} fontWeight={800} fontSize={26} fill={l.c}>{l.t}</text>
                  </g>
                ))}
                {VIF.map((b, i) => {
                  const p = ease(frame, [V + 6 + i * 5, V + 20 + i * 5], [0, 1]);
                  const h = (440 - Y(b.v)) * p;
                  return (
                    <g key={b.n}>
                      <rect x={110 + i * 195} y={440 - h} width={120} height={h} rx={10} fill={b.v > 5 ? C.orange : C.green} />
                      <text x={170 + i * 195} y={440 - h - 14} textAnchor="middle" fontFamily={theme.fonts.display} fontWeight={800} fontSize={34} fill={C.text} opacity={p}>{b.v}</text>
                      <text x={170 + i * 195} y={478} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.dim}>{b.n}</text>
                    </g>
                  );
                })}
              </svg>
            </Panel>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// SCENE 7 — FIX: 4 cards on their words
export const S7: React.FC = () => {
  const s = useScene("s7");
  const F = [
    { t: "Drop one", d: "keep sq ft, drop sq m", c: C.cyan, w: "1:" },
    { t: "Combine them", d: "height + weight → BMI", c: C.orange, w: "2:" },
    { t: "Regularize", d: "Ridge shares credit · Lasso keeps one", c: C.green, w: "3:" },
    { t: "PCA", d: "uncorrelated components", c: C.violet, w: "4:" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="4 · HOW TO FIX IT" c={C.violet} t={<><span style={{ color: C.violet }}>4</span> ways</>} />
      </Pop>
      {F.map((f, i) => (
        <Pop key={f.t} x={540} y={470 + i * 190} at={s.cueS(1, f.w) - 4}>
          <Panel w={980} h={165} color={f.c} style={{ flexDirection: "row", justifyContent: "flex-start", gap: 28, padding: "0 34px" }}>
            <div style={{ width: 84, height: 84, borderRadius: 42, background: f.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 46, color: C.ink }}>{i + 1}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <Txt size={48}>{f.t}</Txt>
              <Txt size={30} font="body" color={C.dim}>{f.d}</Txt>
            </div>
          </Panel>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

// SCENE 8 — THE PERFECT ANSWER (save): WHAT · WHY · DETECT · FIX rows ticking on their words
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const R = [
    { k: "WHAT", t: "features highly correlated → effects can't be separated", c: C.cyan, w: "Multicollinearity" },
    { k: "WHY", t: "unstable, hard-to-interpret coefficients (predictions OK)", c: C.orange, w: "unstable" },
    { k: "DETECT", t: "correlation heatmap + VIF (> 5 look, > 10 serious)", c: C.green, w: "VIF," },
    { k: "FIX", t: "drop / combine features · Ridge / Lasso · PCA", c: C.violet, w: "dropping" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={680} at={s.sent(0).from + 8}>
        <Panel w={1000} h={640} color={C.cyan} style={{ gap: 6 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "18px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 180, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 32, color: C.ink }}>{r.k}</div>
                <Txt size={32} font="body" style={{ whiteSpace: "normal", width: 700, lineHeight: 1.25 }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1100} at={s.cueS(2, "selected.") - 4}>
        <Pill color={C.green} size={36} solid>THE ANSWER THAT GETS YOU SELECTED ✓</Pill>
      </Pop>
      <Pop x={540} y={1200} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — QUIZ: VIF = 12 → C, serious multicollinearity + END CARD
const OPTS = [{ l: "No problem", c: C.cyan }, { l: "Mild, ignore it", c: C.orange }, { l: "Serious multicollinearity", c: C.green }, { l: "The feature is useless", c: C.violet }];
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "mean?");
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
          <Pop x={540} y={470} at={P0 + 4}>
            <Panel w={700} h={240} color={C.orange} style={{ gap: 4 }}>
              <Txt size={36} font="body" color={C.dim}>a feature has</Txt>
              <Txt size={96} color={C.orange} glow>VIF = 12</Txt>
            </Panel>
          </Pop>
          <Pop x={540} y={680} at={Wd - 8}>
            <Txt size={56} color={C.yellow} glow>what does it mean?</Txt>
          </Pop>
          {OPTS.map((o, i) => (
            <Pop key={o.l} x={540} y={790 + i * 100} at={Wd + 4 + i * 4}>
              <div style={{ width: 820, height: 90, boxSizing: "border-box", borderRadius: 20, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(o.c, 0.8)}` }}>
                <div style={{ width: 56, height: 56, borderRadius: 28, background: o.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 32, color: C.ink }}>{"ABCD"[i]}</div>
                <Txt size={40}>{o.l}</Txt>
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
          chips={[{ l: "What", c: C.cyan }, { l: "Why", c: C.orange }, { l: "Detect: VIF", c: C.green }, { l: "Fix", c: C.violet }]} />
      ) : null}
    </AbsoluteFill>
  );
};
