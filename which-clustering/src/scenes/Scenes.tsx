// ML Interview (cheat sheet): which clustering algorithm? K-means, DBSCAN, hierarchical, GMM. Cheat sheet at frame 0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bookmark } from "../components/Guide";
import { Cta } from "../components/Cta";
import { Panel, Pill, Pop, Txt } from "../components/D2";
import { ease } from "../components/Motion";
import { alpha, glowText, theme } from "../theme";
import { SceneId, useScene } from "../timing";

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
const Chip: React.FC<{ t: string; c: string; size?: number }> = ({ t, c, size = 38 }) => (
  <div style={{ padding: "12px 24px", borderRadius: 16, background: alpha(c, 0.2), border: `4px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap" }}>{t}</div>
);


const Side: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Pop x={0} y={0} at={at} anchor="left" style={{ position: "relative", transform: "none" }}>{children}</Pop>
);

// ---------- cluster plots in a 200×124 box, revealed by p ----------
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const KM_C = [{ x: 50, y: 40, c: C.cyan }, { x: 150, y: 38, c: C.green }, { x: 100, y: 92, c: C.violet }];
const KMPlot: React.FC<{ p: number }> = ({ p }) => <>{KM_C.flatMap((b, k) => Array.from({ length: 12 }, (_, i) => { const a = rnd(k * 50 + i) * 6.28, r = rnd(k * 50 + i + 20) * 20; return <circle key={`${k}${i}`} cx={b.x + Math.cos(a) * r} cy={b.y + Math.sin(a) * r * 0.9} r={3.6} fill={p > 0.5 ? b.c : alpha(C.text, 0.6)} opacity={Math.min(1, p * 3)} />; }))}{KM_C.map((b, k) => <g key={k} opacity={p > 0.5 ? 1 : 0}><circle cx={b.x} cy={b.y} r={26} fill="none" stroke={b.c} strokeWidth={1.5} strokeDasharray="4 3" /><text x={b.x} y={b.y + 5} textAnchor="middle" fontSize={14} fontWeight={800} fill="#fff">✚</text></g>)}</>;
const DBPlot: React.FC<{ p: number }> = ({ p }) => { const moon = (cx: number, cy: number, flip: number, c: string, o: number) => Array.from({ length: 16 }, (_, i) => { const a = Math.PI * (i / 15); const r = 34 + (rnd(o + i) - 0.5) * 8; return <circle key={`${o}${i}`} cx={cx + Math.cos(a) * r} cy={cy - flip * Math.sin(a) * r * 0.8} r={3.4} fill={p > 0.5 ? c : alpha(C.text, 0.6)} opacity={Math.min(1, p * 3)} />; }); const noise = [[20, 20], [185, 25], [30, 110], [178, 108], [105, 15]]; return <>{moon(78, 62, 1, C.orange, 0)}{moon(122, 52, -1, C.cyan, 40)}{noise.map(([x, y], i) => <text key={i} x={x} y={y} textAnchor="middle" fontSize={12} fontWeight={800} fill={p > 0.5 ? C.red : alpha(C.text, 0.6)} opacity={Math.min(1, p * 3)}>✕</text>)}</>; };
const HPlot: React.FC<{ p: number }> = ({ p }) => { const xs = [25, 55, 85, 115, 145, 175]; const seg = (d: string, k: number, c: string) => <path key={k} d={d} stroke={c} strokeWidth={3} fill="none" opacity={p * 6 > k ? 1 : 0} />; return <>{xs.map((x, i) => <circle key={i} cx={x} cy={112} r={5} fill={[C.cyan, C.cyan, C.green, C.green, C.violet, C.violet][i]} />)}{seg("M25 107 V85 H55 V107", 0, C.cyan)}{seg("M85 107 V80 H115 V107", 1, C.green)}{seg("M145 107 V88 H175 V107", 2, C.violet)}{seg("M40 85 V55 H100 V80", 3, C.yellow)}{seg("M70 55 V25 H160 V88", 4, C.orange)}<line x1={10} y1={66} x2={190} y2={66} stroke={C.red} strokeWidth={2} strokeDasharray="5 4" opacity={p > 0.9 ? 1 : 0} /></>; };
const GMPlot: React.FC<{ p: number }> = ({ p }) => { const pts = Array.from({ length: 30 }, (_, i) => { const t = rnd(i); const x = 40 + t * 120 + (rnd(i + 70) - 0.5) * 20; const y = 70 - (x - 100) * 0.2 + (rnd(i + 90) - 0.5) * 34; return { x, y, t }; }); return <><ellipse cx={78} cy={74} rx={44} ry={26} transform="rotate(-12 78 74)" fill={alpha(C.cyan, 0.15)} stroke={C.cyan} strokeWidth={2} opacity={p} /><ellipse cx={124} cy={62} rx={44} ry={26} transform="rotate(-12 124 62)" fill={alpha(C.violet, 0.15)} stroke={C.violet} strokeWidth={2} opacity={p} />{pts.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={3.6} fill={p > 0.5 ? (q.t < 0.4 ? C.cyan : q.t > 0.6 ? C.violet : "#9DB4FF") : alpha(C.text, 0.6)} opacity={Math.min(1, p * 3)} />)}</>; };

const AL = [
  { k: "K-MEANS", use: "round groups, known K", c: C.cyan, P: KMPlot, w: "kmeans" },
  { k: "DBSCAN", use: "any shape + noise", c: C.orange, P: DBPlot, w: "dbscan" },
  { k: "HIERARCHICAL", use: "family tree of groups", c: C.green, P: HPlot, w: "hierarchical" },
  { k: "GMM", use: "soft, overlapping groups", c: C.violet, P: GMPlot, w: "gmm" },
];
export const Plot: React.FC<{ i: number; w: number; h: number; p: number }> = ({ i, w, h, p }) => { const { P } = AL[i]; return <svg width={w} height={h} viewBox="0 0 200 124"><P p={p} /></svg>; };

// SCENE 1 — HOOK: the cheat sheet, card by card within 3 s
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  return (
    <AbsoluteFill>
      <Pop x={540} y={200} at={-30}>
        <Pill color={C.red} size={30} solid>❤️ MOST LOVED INTERVIEW QUESTION</Pill>
      </Pop>
      <Pop x={540} y={320} at={-30}>
        <div style={{ textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 58, color: C.text, lineHeight: 1.1, whiteSpace: "nowrap" }}>“Which <span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>clustering</span> algorithm<br />would you use?”</div>
      </Pop>
      <div style={{ position: "absolute", left: 50, right: 50, top: 450, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
        {AL.map((m, i) => {
          const at = -30 + i * 22;
          const p = ease(frame, [at, at + 10], [0, 1]);
          const cp = ease(frame, [at + 4, at + 30], [0, 1]);
          return (
            <div key={m.k} style={{ opacity: p, transform: `scale(${0.85 + 0.15 * p})`, height: 360, borderRadius: 26, background: alpha(m.c, 0.14), border: `4px solid ${m.c}`, boxShadow: `0 0 22px ${alpha(m.c, 0.3)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <Plot i={i} w={400} h={220} p={cp} />
              <span style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: m.c }}>{m.k}</span>
              <Txt size={30} font="body">{m.use}</Txt>
            </div>
          );
        })}
      </div>
      <Pop x={540} y={1250} at={s.sent(1).from - 4} out={s.cueS(2, "Save") - 6}>
        <Pill color={C.yellow} size={34} solid>MOST PEOPLE JUST SAY K-MEANS 😬</Pill>
      </Pop>
      <Pop x={540} y={1250} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={36}>
          <Bookmark size={36} color={C.green} />
          SAVE THIS CHEAT SHEET
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// one algorithm per scene
const AlgoScene: React.FC<{ id: SceneId; i: number; ex: React.ReactNode; good: string; bad: string }> = ({ id, i, ex, good, bad }) => {
  const frame = useCurrentFrame();
  const s = useScene(id);
  const m = AL[i];
  const p = ease(frame, [s.sent(1).from - 10, s.sent(1).from + 40], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag={`${i + 1} / 4 · ${m.k}`} c={m.c} t={<>use it for: <span style={{ color: m.c }}>{m.use}</span></>} />
      </Pop>
      <Pop x={540} y={680} at={4}>
        <Panel w={1000} h={580} color={m.c}><Plot i={i} w={880} h={520} p={p} /></Panel>
      </Pop>
      <Pop x={540} y={1040} at={s.sent(1).from - 4}>
        <Txt size={38} style={{ textAlign: "center" }}>{ex}</Txt>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1120, display: "flex", justifyContent: "center", gap: 18 }}>
        <Side at={s.sent(2).from - 4}><Chip t={`✅ ${good}`} c={C.green} size={27} /></Side>
        <Side at={s.sent(2).from + 10}><Chip t={`⚠️ ${bad}`} c={C.red} size={27} /></Side>
      </div>
    </AbsoluteFill>
  );
};
export const S2: React.FC = () => <AlgoScene id="s2" i={0} ex={<>🛒 customers → 3 segments:<br /><span style={{ color: C.cyan }}>budget</span> · <span style={{ color: C.green }}>regular</span> · <span style={{ color: C.violet }}>premium</span></>} good="fast + simple" bad="weird shapes, outliers" />;
export const S3: React.FC = () => <AlgoScene id="s3" i={1} ex={<>🚨 crime hotspots on a city map:<br />dense = group · lonely = <span style={{ color: C.red }}>✕ noise</span></>} good="no need to choose K" bad="struggles if densities differ" />;
export const S4: React.FC = () => <AlgoScene id="s4" i={2} ex={<>📱 phones + 💻 laptops → electronics → store<br /><span style={{ color: C.red }}>- - -</span> cut the tree at any level</>} good="see every level" bad="slow on big data" />;
export const S5: React.FC = () => <AlgoScene id="s5" i={3} ex={<>👤 this customer: <span style={{ color: C.cyan }}>70% budget</span> · <span style={{ color: C.violet }}>30% premium</span></>} good="soft probabilities" bad="assumes bell shapes" />;

// SCENE 6 — ANALOGY: the party
export const S6: React.FC = () => {
  const s = useScene("s6");
  const rows = [
    { k: "K-MEANS", e: "🪑🪑🪑", t: "host: make 3 tables", c: C.cyan, at: () => s.cueS(1, "host") },
    { k: "DBSCAN", e: "👥 · 🧍", t: "crowds form groups, loners stay alone", c: C.orange, at: () => s.cueS(1, "people") },
    { k: "HIERARCHICAL", e: "👫→👨‍👩‍👧‍👦→🎉", t: "friends → friend groups → party", c: C.green, at: () => s.cueS(2, "friends,") },
    { k: "GMM", e: "🪑½ 🪑½", t: "you belong partly to two tables", c: C.violet, at: () => s.cueS(2, "belong") },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE ANALOGY" c={C.yellow} t={<>think of a <span style={{ color: C.yellow }}>party</span> 🎉</>} />
      </Pop>
      <div style={{ position: "absolute", left: 40, right: 40, top: 380, display: "flex", flexDirection: "column", gap: 22 }}>
        {rows.map((r) => (
          <Side key={r.k} at={r.at() - 4}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "22px 26px", borderRadius: 24, background: alpha(r.c, 0.12), border: `4px solid ${alpha(r.c, 0.8)}`, width: 1000, boxSizing: "border-box" }}>
              <div style={{ width: 300 }}><Txt size={38} color={r.c} style={{ textAlign: "left" }}>{r.k}</Txt><div style={{ fontSize: 44 }}>{r.e}</div></div>
              <Txt size={36} font="body" style={{ whiteSpace: "normal", width: 620, textAlign: "left" }}>{r.t}</Txt>
            </div>
          </Side>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 7 — THE RULE
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const R = [
    { q: "know K + round groups", i: 0, w: "know" },
    { q: "weird shapes or noise", i: 1, w: "weird" },
    { q: "want a hierarchy", i: 2, w: "want" },
    { q: "overlapping groups", i: 3, w: "overlapping" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE RULE" c={C.yellow} t={<>look at your <span style={{ color: C.yellow }}>data</span> first 👀</>} />
      </Pop>
      <div style={{ position: "absolute", left: 50, right: 50, top: 380, display: "flex", flexDirection: "column", gap: 20 }}>
        {R.map((r) => {
          const m = AL[r.i];
          const at = s.cueS(1, r.w);
          const p = ease(frame, [at - 4, at + 6], [0, 1]);
          return (
            <div key={r.q} style={{ display: "flex", alignItems: "center", gap: 18, padding: "10px 24px", borderRadius: 22, background: alpha(m.c, 0.08 + 0.1 * p), border: `3px solid ${alpha(m.c, 0.25 + 0.75 * p)}`, opacity: 0.3 + 0.7 * p }}>
              <div style={{ width: 370 }}><Txt size={36} font="body" style={{ textAlign: "left", whiteSpace: "normal" }}>{r.q}</Txt></div>
              <Txt size={40} color={C.dim}>→</Txt>
              <Plot i={r.i} w={170} h={105} p={p} />
              <Txt size={38} color={m.c}>{m.k}</Txt>
            </div>
          );
        })}
      </div>
      <Pop x={540} y={1180} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={34}>
          <Bookmark size={34} color={C.green} />
          SAVE THIS CHEAT SHEET
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — THE PERFECT ANSWER
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const R = [
    { k: "START", t: "K-means for round groups", c: C.cyan, w: "start" },
    { k: "SWITCH", t: "DBSCAN for odd shapes + noise", c: C.orange, w: "switch" },
    { k: "TREE", t: "hierarchical when I need a tree", c: C.green, w: "hierarchical" },
    { k: "OVERLAP", t: "GMM when groups overlap", c: C.violet, w: "overlap." },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={360} at={s.cueS(1, "depends") - 4}>
        <Txt size={42}>“It <span style={{ color: C.yellow }}>depends on the data</span>.”</Txt>
      </Pop>
      <Pop x={540} y={690} at={s.sent(0).from + 8}>
        <Panel w={1000} h={560} color={C.cyan} style={{ gap: 4 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "20px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 220, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>{r.k}</div>
                <Txt size={38} font="body" style={{ whiteSpace: "normal", width: 680, lineHeight: 1.25, textAlign: "left" }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1060} at={s.cueS(2, "selected.") - 4}>
        <Pill color={C.green} size={36} solid>THE ANSWER THAT GETS YOU SELECTED ✓</Pill>
      </Pop>
      <Pop x={540} y={1160} at={s.cueS(2, "Save") - 4}>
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
  return (
    <AbsoluteFill>
      <Cta FOL={s.sent(0).from} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
        chips={[{ l: "K-means: round", c: C.cyan }, { l: "DBSCAN: noise", c: C.orange }, { l: "GMM: overlap", c: C.violet }]} />
    </AbsoluteFill>
  );
};
