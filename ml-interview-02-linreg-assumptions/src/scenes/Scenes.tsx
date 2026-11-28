// ML Interview Question #2 — What are the assumptions of linear regression?
// S1 hook · S2 residuals + LINE · S3–S7 the 5 assumptions (WHAT · WHY · HOW TO CHECK with GOOD ✓ / BAD ✗ plots · FIX) ·
// S8 the perfect answer (save) · S9 quiz + end card.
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
export const LETTERS = [
  { l: "L", w: "Linearity", c: C.cyan },
  { l: "I", w: "Independence", c: C.orange },
  { l: "N", w: "Normality", c: C.green },
  { l: "E", w: "Equal variance", c: C.violet },
  { l: "+", w: "No multicollinearity", c: C.yellow },
];

const mul = (a: number) => () => {
  a |= 0;
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const gauss = (r: () => number) => r() + r() + r() - 1.5;

const Stamp: React.FC<{ at: number; text: string; y: number; c?: string; size?: number }> = ({ at, text, y, c = C.red, size = 90 }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at - 3, at + 4], [0, 1]);
  if (frame < at - 3) return null;
  return <div style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%, -50%) rotate(-7deg) scale(${2 - p})`, opacity: p, padding: "10px 36px", border: `8px solid ${c}`, borderRadius: 18, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: size, color: c, background: "rgba(10,14,40,0.85)", textShadow: glowText(c, 0.5), whiteSpace: "nowrap" }}>{text}</div>;
};

// ---------- the diagnostic mini plots (380 × 240) ----------
type Kind = "resid" | "time" | "qq" | "funnel" | "vif";
const W = 380, H = 240;
const Axes0: React.FC<{ zero?: boolean; xl?: string }> = ({ zero = true, xl }) => (
  <g>
    <line x1={20} y1={H - 20} x2={W - 10} y2={H - 20} stroke={alpha(C.text, 0.4)} strokeWidth={3} />
    <line x1={20} y1={10} x2={20} y2={H - 20} stroke={alpha(C.text, 0.4)} strokeWidth={3} />
    {zero ? <line x1={20} y1={(H - 10) / 2} x2={W - 10} y2={(H - 10) / 2} stroke={alpha(C.text, 0.35)} strokeWidth={2} strokeDasharray="8 6" /> : null}
    {xl ? <text x={W - 12} y={H - 2} textAnchor="end" fontFamily={theme.fonts.body} fontWeight={700} fontSize={18} fill={C.dim}>{xl}</text> : null}
  </g>
);
const pts = (kind: Kind, bad: boolean) => {
  const r = mul(kind.length * 31 + (bad ? 7 : 3));
  const mid = (H - 10) / 2;
  return Array.from({ length: 30 }, (_, i) => {
    const x = 34 + i * ((W - 60) / 29);
    const u = (x - 34) / (W - 60);
    let y = mid + gauss(r) * 50;
    if (kind === "resid" && bad) y = mid - 80 + 320 * (u - 0.5) ** 2 + gauss(r) * 14;
    if (kind === "time" && bad) y = mid + Math.sin(u * Math.PI * 2.4) * 62 + gauss(r) * 10;
    if (kind === "funnel") y = mid + gauss(r) * (bad ? 8 + 150 * u : 46);
    if (kind === "qq") { const q = u * 2 - 1; y = mid - q * 90 + (bad ? (q > 0.3 ? -(q - 0.3) * 160 : q < -0.5 ? -(q + 0.5) * 60 : 0) : gauss(r) * 6); }
    return { x, y: Math.max(14, Math.min(H - 24, y)) };
  });
};
const Plot: React.FC<{ kind: Kind; bad: boolean; c: string }> = ({ kind, bad, c }) => {
  if (kind === "vif") {
    const bars = bad ? [{ n: "sqft", v: 14 }, { n: "sq m", v: 14 }, { n: "BHK", v: 1.8 }] : [{ n: "area", v: 1.6 }, { n: "BHK", v: 1.4 }, { n: "age", v: 1.2 }];
    const Y = (v: number) => H - 20 - (Math.min(v, 15) / 15) * (H - 40);
    return (
      <svg width={W} height={H}>
        <Axes0 zero={false} />
        <line x1={20} y1={Y(10)} x2={W - 10} y2={Y(10)} stroke={C.red} strokeWidth={3} strokeDasharray="8 6" />
        <text x={W - 12} y={Y(10) - 8} textAnchor="end" fontFamily={theme.fonts.body} fontWeight={800} fontSize={18} fill={C.red}>VIF 10</text>
        {bars.map((b, i) => (
          <g key={b.n}>
            <rect x={60 + i * 105} y={Y(b.v)} width={70} height={H - 20 - Y(b.v)} rx={6} fill={b.v > 5 ? C.red : c} />
            <text x={95 + i * 105} y={Y(b.v) - 8} textAnchor="middle" fontFamily={theme.fonts.display} fontWeight={800} fontSize={20} fill={C.text}>{b.v}</text>
            <text x={95 + i * 105} y={H - 2} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={700} fontSize={18} fill={C.dim}>{b.n}</text>
          </g>
        ))}
      </svg>
    );
  }
  const P = pts(kind, bad);
  return (
    <svg width={W} height={H}>
      <Axes0 zero={kind !== "qq"} xl={kind === "time" ? "time →" : kind === "qq" ? "theoretical →" : "predicted →"} />
      {kind === "qq" ? <line x1={34} y1={(H - 10) / 2 + 90} x2={W - 26} y2={(H - 10) / 2 - 90} stroke={C.yellow} strokeWidth={3} /> : null}
      {kind === "time" ? <polyline points={P.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={alpha(c, 0.5)} strokeWidth={2} /> : null}
      {P.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={6} fill={bad ? C.red : c} />)}
      {kind === "funnel" && bad ? <path d={`M34 ${(H - 10) / 2 - 8} L${W - 26} 14 M34 ${(H - 10) / 2 + 8} L${W - 26} ${H - 24}`} stroke={C.yellow} strokeWidth={3} strokeDasharray="8 6" /> : null}
      {kind === "resid" && bad ? <path d={Array.from({ length: 30 }, (_, i) => { const x = 34 + i * ((W - 60) / 29); const u = (x - 34) / (W - 60); return `${i ? "L" : "M"}${x} ${(H - 10) / 2 - 80 + 320 * (u - 0.5) ** 2}`; }).join(" ")} fill="none" stroke={C.yellow} strokeWidth={3} strokeDasharray="8 6" /> : null}
    </svg>
  );
};

// ---------- the assumption scene ----------
export const AssumpScene: React.FC<{ id: string; n: number; name: string; term?: string; kind: Kind; tool: string; why: React.ReactNode; badW: string; good: string; bad: string; fix: React.ReactNode }> = ({ id, n, name, term, kind, tool, why, badW, good, bad, fix }) => {
  const frame = useCurrentFrame();
  const s = useScene(id as never);
  const L = LETTERS[n - 1];
  const WHY = s.cueS(1, "Why?");
  const CHK = s.cueS(2, "check:");
  const BAD = s.cueS(2, badW);
  const FIX = s.cueS(2, "Fix:");
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 195, display: "flex", justifyContent: "center", gap: 10 }}>
        {LETTERS.map((k, i) => (
          <div key={k.l} style={{ width: i === n - 1 ? 74 : 54, height: i === n - 1 ? 74 : 54, borderRadius: 16, background: i === n - 1 ? k.c : i < n - 1 ? alpha(C.green, 0.25) : "rgba(255,255,255,0.05)", border: `3px solid ${i === n - 1 ? k.c : i < n - 1 ? C.green : alpha(C.text, 0.25)}`, boxShadow: i === n - 1 ? `0 0 20px ${k.c}` : undefined, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: i === n - 1 ? 42 : 28, color: i === n - 1 ? C.ink : C.text }}>{k.l}</div>
        ))}
      </div>
      <Pop x={540} y={330} at={0}>
        <Txt size={72} style={{ textShadow: glowText(L.c, 0.5) }}>{n}. {name}</Txt>
      </Pop>
      {term ? (
        <Pop x={540} y={405} at={s.cueS(0, term.split(" ")[0].toLowerCase()) - 4}>
          <Pill color={L.c} size={28}>{term}</Pill>
        </Pop>
      ) : null}
      <Pop x={540} y={590} at={WHY - 4}>
        <Panel w={1000} h={210} color={C.orange} style={{ alignItems: "flex-start", padding: "0 34px", gap: 10 }}>
          <div style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, letterSpacing: "0.18em", color: C.text }}><span style={{ color: C.orange }}>●</span> WHY IT'S NEEDED</div>
          <Txt size={34} font="body" style={{ whiteSpace: "normal", lineHeight: 1.25 }}>{why}</Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={930} at={CHK - 4}>
        <Panel w={1000} h={400} color={C.cyan} style={{ gap: 10 }}>
          <div style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, letterSpacing: "0.18em", color: C.text }}><span style={{ color: C.cyan }}>●</span> HOW TO CHECK: <span style={{ color: C.cyan, letterSpacing: "0.04em" }}>{tool}</span></div>
          <div style={{ display: "flex", gap: 30 }}>
            {[false, true].map((b) => (
              <div key={String(b)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: b ? ease(frame, [BAD - 4, BAD + 4], [0, 1]) : 1 }}>
                <Plot kind={kind} bad={b} c={L.c} />
                <Pill color={b ? C.red : C.green} size={24} solid>{b ? `✗ ${bad}` : `✓ ${good}`}</Pill>
              </div>
            ))}
          </div>
        </Panel>
      </Pop>
      <Pop x={540} y={1200} at={FIX - 4}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 28px", borderRadius: 999, background: alpha(C.green, 0.16), border: `3px solid ${C.green}` }}>
          <Pill color={C.green} size={24} solid>FIX</Pill>
          <Txt size={34}>{fix}</Txt>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 1 — HOOK
export const S1: React.FC = () => {
  const s = useScene("s1");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={32} solid>ML INTERVIEW QUESTION #2</Pill>
      </Pop>
      <Pop x={540} y={430} at={0}>
        <div style={{ textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, lineHeight: 1.04, color: C.text, whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 76 }}>The assumptions of</div>
          <div style={{ fontSize: 84, color: C.cyan, textShadow: glowText(C.cyan, 0.5) }}>LINEAR REGRESSION?</div>
        </div>
      </Pop>
      <Pop x={540} y={690} at={s.cueS(1, "normal.") - 8}>
        <Panel w={860} h={130} color={C.dim}>
          <Txt size={46} font="body">most say: “the data must be normal”</Txt>
        </Panel>
      </Pop>
      <Stamp at={s.cueS(1, "Wrong.")} text="WRONG" y={710} />
      <Pop x={540} y={890} at={s.cueS(1, "errors,") - 4}>
        <Pill color={C.yellow} size={42} solid>IT'S THE ERRORS (RESIDUALS)</Pill>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", gap: 14 }}>
        {[{ t: "5 ASSUMPTIONS", w: "5", c: C.cyan }, { t: "WHY", w: "matters,", c: C.orange }, { t: "HOW TO CHECK", w: "check", c: C.green }].map((k) => (
          <Pop key={k.t} x={0} y={0} at={s.cueS(2, k.w) - 4} anchor="left" style={{ position: "relative", transform: "none" }}>
            <Pill color={k.c} size={34}>{k.t}</Pill>
          </Pop>
        ))}
      </div>
      <Pop x={540} y={1140} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS FOR YOUR INTERVIEW
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — RESIDUALS + LINE
const SC = (() => { const r = mul(5); return Array.from({ length: 12 }, (_, i) => { const x = 110 + i * 66; return { x, y: 420 - (x - 80) * 0.36 + gauss(r) * 70 }; }); })();
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const GAP = s.cueS(0, "gap");
  const LINE = s.cueS(1, "LINE,");
  const top = 1 - ease(frame, [LINE - 8, LINE], [0, 1]);
  const ly = (x: number) => 425 - (x - 80) * 0.36;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={260} at={0}>
          <Txt size={56}>first: the <span style={{ color: C.yellow }}>residual</span></Txt>
        </Pop>
        <Pop x={540} y={640} at={4}>
          <Panel w={1000} h={520} color={C.cyan}>
            <svg width={940} height={470} viewBox="0 0 940 470">
              <line x1={60} y1={ly(60)} x2={900} y2={ly(900)} stroke={C.cyan} strokeWidth={6} />
              {SC.map((p, i) => <line key={`r${i}`} x1={p.x} y1={p.y} x2={p.x} y2={ly(p.x)} stroke={C.yellow} strokeWidth={4} opacity={ease(frame, [GAP + i * 2 - 4, GAP + i * 2 + 4], [0, 1])} />)}
              {SC.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={11} fill={C.text} />)}
            </svg>
          </Panel>
        </Pop>
        <Pop x={540} y={980} at={GAP - 4}>
          <Txt size={44}><span style={{ color: C.yellow }}>residual</span> = actual − predicted</Txt>
        </Pop>
        <Pop x={540} y={1070} at={s.cueS(0, "Almost") - 4}>
          <Txt size={36} font="body" color={C.dim}>almost every assumption is about these</Txt>
        </Pop>
      </div>
      {frame >= LINE - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={280} at={LINE}>
            <Txt size={52}>remember: <span style={{ color: C.yellow }}>LINE</span> + 1</Txt>
          </Pop>
          {LETTERS.map((k, i) => (
            <Pop key={k.l} x={540} y={450 + i * 150} at={i < 4 ? LINE + 4 + i * 6 : s.cueS(1, "more.") - 4}>
              <div style={{ width: 760, display: "flex", alignItems: "center", gap: 30 }}>
                <div style={{ width: 110, height: 110, borderRadius: 26, background: k.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 70, color: C.ink, boxShadow: `0 0 26px ${alpha(k.c, 0.6)}` }}>{k.l}</div>
                <Txt size={54}>{k.w}</Txt>
              </div>
            </Pop>
          ))}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

const y = (t: string) => <span style={{ color: C.yellow }}>{t}</span>;
export const S3: React.FC = () => <AssumpScene id="s3" n={1} name="Linearity" kind="resid" tool="residuals vs predicted" why={<>the model only draws {y("straight lines")}; on a curve every prediction is {y("biased")}</>} badW="U" good="random cloud" bad="U shape = curved" fix={<>add x², or transform X</>} />;
export const S4: React.FC = () => <AssumpScene id="s4" n={2} name="Independence" kind="time" tool="Durbin-Watson test" why={<>linked errors look {y("too certain")}, so your {y("p-values lie")} (common in time data)</>} badW="Close" good="DW ≈ 2" bad="DW ≈ 0.6 linked" fix={<>add lag features, or a time-series model</>} />;
export const S5: React.FC = () => <AssumpScene id="s5" n={3} name="Normality" term="of the RESIDUALS, not the data" kind="qq" tool="Q-Q plot" why={<>{y("confidence intervals")} and {y("p-values")} assume it</>} badW="curve" good="on the line" bad="curve = skewed" fix={<>log(Y) · matters less with big samples</>} />;
export const S6: React.FC = () => <AssumpScene id="s6" n={4} name="Equal Variance" term="HOMOSCEDASTICITY" kind="funnel" tool="residual plot / Breusch-Pagan" why={<>big salaries → {y("big errors")}: the {y("standard errors")} become wrong</>} badW="funnel" good="same spread" bad="funnel shape" fix={<>log(Y), or weighted least squares</>} />;
export const S7: React.FC = () => <AssumpScene id="s7" n={5} name="No Multicollinearity" kind="vif" tool="VIF (variance inflation factor)" why={<>sq ft vs sq m: the model can't tell which matters → {y("coefficients swing")}</>} badW="Above" good="VIF < 5" bad="VIF > 10" fix={<>drop one, or combine them</>} />;

// SCENE 8 — THE PERFECT ANSWER (save)
const ANS = [
  { a: "Linearity", t: "residual plot", w: "Linearity:" },
  { a: "Independence", t: "Durbin-Watson", w: "Independence:" },
  { a: "Normality", t: "Q-Q plot", w: "Normality:" },
  { a: "Equal variance", t: "funnel check", w: "Equal" },
  { a: "No multicollinearity", t: "VIF", w: "Multicollinearity:" },
];
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={56} color={C.yellow} glow>THE PERFECT ANSWER</Txt>
      </Pop>
      <Pop x={540} y={650} at={s.sent(0).from + 10}>
        <Panel w={1000} h={600} color={C.cyan} style={{ gap: 4 }}>
          <div style={{ width: 900, display: "flex", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, letterSpacing: "0.16em", color: C.dim, paddingBottom: 6 }}>
            <div style={{ width: 520 }}>ASSUMPTION</div>
            <div>HOW TO CHECK</div>
          </div>
          {ANS.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 6], [0, 1]);
            return (
              <div key={r.a} style={{ width: 900, display: "flex", alignItems: "center", padding: "14px 0", borderTop: `2px solid ${alpha(C.text, 0.08)}`, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 520, display: "flex", alignItems: "center", gap: 18 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 14, background: LETTERS[i].c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 32, color: C.ink }}>{LETTERS[i].l}</div>
                  <Txt size={38}>{r.a}</Txt>
                </div>
                <Pill color={LETTERS[i].c} size={30}>{r.t}</Pill>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1050} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={36}>
          <Bookmark size={36} color={C.green} />
          SAVE THIS FOR YOUR INTERVIEW
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — QUIZ (funnel → C equal variance) + END CARD
const OPTS = [{ l: "Linearity", c: C.cyan }, { l: "Independence", c: C.orange }, { l: "Equal variance", c: C.green }, { l: "Normality", c: C.violet }];
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const P0 = s.sent(0).from;
  const Wd = s.cueS(0, "assumption");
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
            <Panel w={600} h={300} color={C.red}>
              <Plot kind="funnel" bad c={C.red} />
            </Panel>
          </Pop>
          <Pop x={540} y={690} at={Wd - 8}>
            <Txt size={50} color={C.yellow} glow>which assumption is broken?</Txt>
          </Pop>
          {OPTS.map((o, i) => (
            <Pop key={o.l} x={540} y={810 + i * 105} at={Wd + 4 + i * 4}>
              <div style={{ width: 760, height: 90, boxSizing: "border-box", borderRadius: 20, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(o.c, 0.8)}` }}>
                <div style={{ width: 56, height: 56, borderRadius: 28, background: o.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 32, color: C.ink }}>{"ABCD"[i]}</div>
                <Txt size={42}>{o.l}</Txt>
              </div>
            </Pop>
          ))}
          <div style={{ transform: "scale(1.35)", transformOrigin: "540px 1270px", position: "absolute", inset: 0 }}>
            <PollHint at={VOTE - 2} out={FOL - 4} y={1270} />
          </div>
        </AbsoluteFill>
      ) : null}
      {frame >= FOL - 6 ? (
        <Cta FOL={FOL} FOLW={s.cueS(1, "Follow")} DATAW={s.cueS(1, "data")} SIMPLE={s.cueS(1, "simple!")}
          chips={[{ l: "Linearity", c: C.cyan }, { l: "Independence", c: C.orange }, { l: "Normality", c: C.green }, { l: "Equal variance", c: C.violet }]} />
      ) : null}
    </AbsoluteFill>
  );
};
