// ML Interview (unnumbered): K in KNN vs K in K-means. Hook: "same thing, number of neighbours" → REJECTED.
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
const KC = C.cyan; // KNN
const MC = C.orange; // K-means
// fruit points for KNN: apples (red) and oranges (orange); the new point "?" at (430, 250)
const APPLES = [[300, 190], [360, 300], [470, 330], [250, 320], [390, 150]];
const ORANGES = [[520, 200], [640, 160], [700, 300], [600, 380], [760, 220]];
const NEW: [number, number] = [430, 250];
const near3 = [[360, 300], [470, 330], [520, 200]]; // 2 apples + 1 orange
const KnnPlot: React.FC<{ at: number; ringAt: number; voteAt: number; k?: number }> = ({ at, ringAt, voteAt }) => {
  const frame = useCurrentFrame();
  const r = 120 * ease(frame, [ringAt, ringAt + 16], [0, 1]);
  const v = ease(frame, [voteAt - 2, voteAt + 8], [0, 1]);
  return (
    <svg width={900} height={460} viewBox="150 60 700 400">
      <circle cx={NEW[0]} cy={NEW[1]} r={r} fill={alpha(KC, 0.12)} stroke={KC} strokeWidth={4} strokeDasharray="10 8" />
      {near3.map(([x, y], i) => <line key={i} x1={NEW[0]} y1={NEW[1]} x2={x} y2={y} stroke={KC} strokeWidth={4} opacity={ease(frame, [ringAt + 10 + i * 4, ringAt + 16 + i * 4], [0, 1])} />)}
      {APPLES.map(([x, y], i) => <text key={`a${i}`} x={x} y={y + 16} textAnchor="middle" fontSize={44} opacity={ease(frame, [at + i * 2, at + i * 2 + 6], [0, 1])}>🍎</text>)}
      {ORANGES.map(([x, y], i) => <text key={`o${i}`} x={x} y={y + 16} textAnchor="middle" fontSize={44} opacity={ease(frame, [at + 10 + i * 2, at + 16 + i * 2], [0, 1])}>🍊</text>)}
      <circle cx={NEW[0]} cy={NEW[1]} r={28} fill={v > 0.5 ? C.red : C.text} stroke="#fff" strokeWidth={3} />
      <text x={NEW[0]} y={NEW[1] + 12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={34} fill={C.ink}>{v > 0.5 ? "🍎" : "?"}</text>
    </svg>
  );
};
// customers for K-means: three blobs that get coloured into 3 clusters with centroids
const BLOBS = [
  { cx: 280, cy: 330, c: C.green, n: "budget" },
  { cx: 500, cy: 200, c: C.cyan, n: "regular" },
  { cx: 720, cy: 330, c: C.violet, n: "premium" },
];
const PTS = BLOBS.flatMap((b, k) => Array.from({ length: 9 }, (_, i) => ({ x: b.cx + Math.cos(i * 2.4 + k) * (30 + (i * 13) % 50), y: b.cy + Math.sin(i * 2.4 + k) * (25 + (i * 17) % 45), k })));
const KmPlot: React.FC<{ at: number; colorAt: number; labelAt: number }> = ({ at, colorAt, labelAt }) => {
  const frame = useCurrentFrame();
  const cp = ease(frame, [colorAt, colorAt + 20], [0, 1]);
  return (
    <svg width={900} height={460} viewBox="150 80 700 400">
      {PTS.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={13} fill={cp > 0.5 ? BLOBS[p.k].c : alpha(C.text, 0.7)} opacity={ease(frame, [at + i, at + i + 5], [0, 1])} />)}
      {BLOBS.map((b, k) => (
        <g key={k} opacity={cp}>
          <circle cx={b.cx} cy={b.cy} r={95} fill="none" stroke={b.c} strokeWidth={3} strokeDasharray="8 6" />
          <text x={b.cx} y={b.cy + 14} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill="#fff">✚</text>
          <text x={b.cx} y={b.cy + 130} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={b.c} opacity={ease(frame, [labelAt + k * 6, labelAt + k * 6 + 8], [0, 1])}>{b.n}</text>
        </g>
      ))}
    </svg>
  );
};

// SCENE 1 — HOOK: "K in KNN vs K in K-means?" → "same thing, number of neighbours 😎" → REJECTED → two K's → save
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={560} at={0}>
          <Panel w={1000} h={460} color={C.cyan} style={{ gap: 18 }}>
            <Txt size={32} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <div style={{ padding: "14px 34px", borderRadius: 22, background: alpha(KC, 0.2), border: `4px solid ${KC}` }}><Txt size={70} color={KC}><span style={{ color: C.yellow }}>K</span>NN</Txt></div>
              <Txt size={60} color={C.dim}>vs</Txt>
              <div style={{ padding: "14px 34px", borderRadius: 22, background: alpha(MC, 0.2), border: `4px solid ${MC}` }}><Txt size={70} color={MC}><span style={{ color: C.yellow }}>K</span>-means</Txt></div>
            </div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 54, color: C.text }}>“What's the difference in <span style={{ color: C.yellow }}>K</span>?”</div>
          </Panel>
        </Pop>
        <Pop x={540} y={1010} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 48, color: "#0A1A3A", whiteSpace: "nowrap" }}>Same thing! Number<br />of neighbours 😎</div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1020} size={110} />
      </div>
      {frame >= ANS - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={430} at={ANS}>
            <Txt size={56}>same letter, <span style={{ color: C.yellow }}>totally different meaning</span></Txt>
          </Pop>
          <div style={{ position: "absolute", left: 0, right: 0, top: 540, display: "flex", justifyContent: "center", gap: 26 }}>
            <Side at={ANS + 8}><Panel w={480} h={420} color={KC} style={{ gap: 12 }}><Txt size={56} color={KC}>KNN</Txt><div style={{ fontSize: 80 }}>🗳️</div><Txt size={40}>K = neighbours</Txt><Txt size={40}>that <span style={{ color: KC }}>vote</span></Txt></Panel></Side>
            <Side at={ANS + 18}><Panel w={480} h={420} color={MC} style={{ gap: 12 }}><Txt size={56} color={MC}>K-MEANS</Txt><div style={{ fontSize: 80 }}>🧺</div><Txt size={40}>K = groups</Txt><Txt size={40}>to <span style={{ color: MC }}>create</span></Txt></Panel></Side>
          </div>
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

// SCENE 2 — K IN KNN: K = 3 neighbours vote → 2 apples + 1 orange → apple · supervised
export const S2: React.FC = () => {
  const s = useScene("s2");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="K IN KNN" c={KC} t={<>K = how many <span style={{ color: KC }}>neighbours vote</span></>} />
      </Pop>
      <Pop x={540} y={680} at={4}>
        <Panel w={1000} h={560} color={KC}><KnnPlot at={s.sent(1).from - 6} ringAt={s.cueS(1, "closest") - 4} voteAt={s.cueS(2, "apple.")} /></Panel>
      </Pop>
      <Pop x={540} y={1040} at={s.cueS(1, "apples,") - 4}>
        <Txt size={44}>K = 3 → <span style={{ color: C.red }}>🍎 🍎</span> + <span style={{ color: C.orange }}>🍊</span> → majority: <span style={{ color: C.red }}>apple</span></Txt>
      </Pop>
      <Pop x={540} y={1150} at={s.cueS(2, "supervised:") - 4}>
        <Pill color={KC} size={34} solid>SUPERVISED · NEEDS LABELS</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — CHOOSING K IN KNN: K = 1 (noisy) vs K = 50 (too smooth) → test values, odd K
export const S3: React.FC = () => {
  const s = useScene("s3");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="CHOOSING K IN KNN" c={KC} t={<>not too <span style={{ color: C.red }}>small</span>, not too <span style={{ color: C.violet }}>big</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 26 }}>
        <Side at={s.cueS(0, "small") - 4}><Panel w={480} h={460} color={C.red} style={{ gap: 12 }}><Txt size={70} color={C.red}>K = 1</Txt><svg width={360} height={160} viewBox="0 0 360 160"><path d="M10 80 L40 30 L70 120 L100 20 L130 140 L160 40 L190 110 L220 30 L250 130 L280 50 L310 120 L350 60" stroke={C.red} strokeWidth={6} fill="none" /></svg><Txt size={36}>follows the noise</Txt></Panel></Side>
        <Side at={s.cueS(0, "large") - 4}><Panel w={480} h={460} color={C.violet} style={{ gap: 12 }}><Txt size={70} color={C.violet}>K = 50</Txt><svg width={360} height={160} viewBox="0 0 360 160"><path d="M10 90 L350 70" stroke={C.violet} strokeWidth={6} fill="none" /></svg><Txt size={36}>too smooth</Txt></Panel></Side>
      </div>
      <Pop x={540} y={1050} at={s.sent(1).from - 4}>
        <Pill color={C.green} size={36} solid>✅ TEST A FEW VALUES · PICK AN ODD K (NO TIES)</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — K IN K-MEANS: K = 3 groups from unlabelled customers → budget / regular / premium · unsupervised
export const S4: React.FC = () => {
  const s = useScene("s4");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="K IN K-MEANS" c={MC} t={<>K = how many <span style={{ color: MC }}>groups to create</span></>} />
      </Pop>
      <Pop x={540} y={680} at={4}>
        <Panel w={1000} h={560} color={MC}><KmPlot at={s.cueS(1, "customers") - 6} colorAt={s.cueS(1, "finds") - 4} labelAt={s.cueS(1, "budget,") - 4} /></Panel>
      </Pop>
      <Pop x={540} y={1040} at={s.cueS(1, "3") - 4}>
        <Txt size={44}>K = 3 → <span style={{ color: C.green }}>budget</span> · <span style={{ color: C.cyan }}>regular</span> · <span style={{ color: C.violet }}>premium</span></Txt>
      </Pop>
      <Pop x={540} y={1150} at={s.sent(2).from - 4}>
        <Pill color={MC} size={34} solid>UNSUPERVISED · NO LABELS</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 5 — CHOOSING K IN K-MEANS: the elbow method
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const D = s.sent(1).from;
  const err = [100, 55, 30, 24, 20, 17, 15, 13.5];
  const d = ease(frame, [D, D + 40], [0, 1]);
  const X = (k: number) => 80 + (k - 1) * 105;
  const Y = (e: number) => 380 - e * 3.2;
  const pts = err.map((e, i) => [X(i + 1), Y(e)] as [number, number]).slice(0, Math.max(1, Math.ceil(err.length * d)));
  const EL = s.cueS(1, "elbow.");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="CHOOSING K IN K-MEANS" c={MC} t={<>the <span style={{ color: MC }}>elbow</span> method 💪</>} />
      </Pop>
      <Pop x={540} y={700} at={4}>
        <Panel w={1000} h={600} color={MC}>
          <svg width={900} height={480} viewBox="0 0 900 440">
            <line x1={60} y1={380} x2={880} y2={380} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
            <line x1={60} y1={380} x2={60} y2={30} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
            <text x={870} y={420} textAnchor="end" fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.dim}>K →</text>
            <text x={70} y={40} fontFamily={theme.fonts.body} fontWeight={800} fontSize={24} fill={C.dim}>error ↑</text>
            {err.map((_, i) => <text key={i} x={X(i + 1)} y={410} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill={C.dim}>{i + 1}</text>)}
            <path d={pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ")} stroke={MC} strokeWidth={7} fill="none" />
            {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill={MC} />)}
            <g opacity={ease(frame, [EL - 6, EL + 6], [0, 1])}>
              <circle cx={X(3)} cy={Y(30)} r={30} fill="none" stroke={C.green} strokeWidth={6} />
              <text x={X(3) + 40} y={Y(30) - 30} fontFamily={F} fontWeight={800} fontSize={36} fill={C.green}>elbow → K = 3 ✓</text>
            </g>
          </svg>
        </Panel>
      </Pop>
      <Pop x={540} y={1080} at={s.cueS(1, "stops") - 4}>
        <Txt size={38} font="body">pick K where the error <span style={{ color: C.yellow }}>stops dropping fast</span></Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 6 — SIDE BY SIDE table
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const A = s.sent(1).from, B = s.cueS(1, "K-means'");
  const R = [
    { k: "K means", a: "neighbours that vote", b: "groups to create" },
    { k: "task", a: "classify one new point", b: "cluster the whole dataset" },
    { k: "learning", a: "supervised (labels)", b: "unsupervised (no labels)" },
    { k: "choose K", a: "test values, odd K", b: "elbow method" },
  ];
  const cell = (t: string, c: string, at: number) => { const p = ease(frame, [at - 2, at + 8], [0, 1]); return <div style={{ width: 380, height: 120, borderRadius: 18, background: alpha(c, 0.15 * p), border: `3px solid ${alpha(c, p)}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.15 + 0.85 * p, textAlign: "center", padding: "0 10px", boxSizing: "border-box" }}><Txt size={32} style={{ whiteSpace: "normal" }}>{t}</Txt></div>; };
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="SIDE BY SIDE" c={C.green} t={<><span style={{ color: KC }}>KNN</span> vs <span style={{ color: MC }}>K-means</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 40, top: 380, width: 1000, display: "grid", gridTemplateColumns: "200px 380px 380px", gap: 14, alignItems: "center" }}>
        <div />
        <Txt size={42} color={KC} style={{ textAlign: "center" }}>KNN</Txt>
        <Txt size={42} color={MC} style={{ textAlign: "center" }}>K-MEANS</Txt>
        {R.map((r, i) => (
          <React.Fragment key={r.k}>
            <Txt size={30} font="body" color={C.dim}>{r.k}</Txt>
            {cell(r.a, KC, A + i * 8)}
            {cell(r.b, MC, B + i * 8)}
          </React.Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 7 — ANALOGY: new student → KNN asks 3 closest friends · K-means: teacher splits the class into 3 teams
export const S7: React.FC = () => {
  const s = useScene("s7");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE ANALOGY" c={C.yellow} t={<>a new student joins the <span style={{ color: C.yellow }}>school</span> 🏫</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 26 }}>
        <Side at={s.sent(1).from - 4}>
          <Panel w={480} h={600} color={KC} style={{ gap: 14 }}>
            <Txt size={50} color={KC}>KNN</Txt>
            <div style={{ fontSize: 70 }}>🧑‍🎓</div>
            <div style={{ fontSize: 56 }}>👫🧑</div>
            <Txt size={34} style={{ textAlign: "center", whiteSpace: "normal", width: 420 }}>asks their <span style={{ color: KC }}>3 closest friends</span> which club to join</Txt>
          </Panel>
        </Side>
        <Side at={s.cueS(1, "K-means:") - 4}>
          <Panel w={480} h={600} color={MC} style={{ gap: 14 }}>
            <Txt size={50} color={MC}>K-MEANS</Txt>
            <div style={{ fontSize: 70 }}>👩‍🏫</div>
            <div style={{ display: "flex", gap: 12, fontSize: 40 }}><span>🟢🟢</span><span>🔵🔵</span><span>🟣🟣</span></div>
            <Txt size={34} style={{ textAlign: "center", whiteSpace: "normal", width: 420 }}>teacher splits the <span style={{ color: MC }}>whole class into 3 teams</span></Txt>
          </Panel>
        </Side>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 8 — THE PERFECT ANSWER (save)
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const R = [
    { k: "KNN", t: "K = nearest neighbours that vote · supervised", c: KC, w: "KNN," },
    { k: "K-MEANS", t: "K = clusters to form · unsupervised", c: MC, w: "K-means," },
    { k: "CHOOSE K", t: "KNN: cross-validation · K-means: elbow method", c: C.green, w: "pick" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={640} at={s.sent(0).from + 8}>
        <Panel w={1000} h={520} color={C.cyan} style={{ gap: 6 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "22px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 230, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>{r.k}</div>
                <Txt size={34} font="body" style={{ whiteSpace: "normal", width: 670, lineHeight: 1.25 }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1020} at={s.cueS(2, "selected.") - 4}>
        <Pill color={C.green} size={36} solid>THE ANSWER THAT GETS YOU SELECTED ✓</Pill>
      </Pop>
      <Pop x={540} y={1120} at={s.cueS(2, "Save") - 4}>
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
  const FOL = s.sent(0).from;
  return (
    <AbsoluteFill>
      <Cta FOL={FOL} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
        chips={[{ l: "KNN: K votes", c: KC }, { l: "K-means: K groups", c: MC }]} />
    </AbsoluteFill>
  );
};
