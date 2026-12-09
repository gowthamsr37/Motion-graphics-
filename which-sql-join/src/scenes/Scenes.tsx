// ML Interview (cheat sheet): which SQL join? Inner, left, right, full, cross. Students × enrolments example.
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

const LC = C.cyan; // left table: students
const RC = C.orange; // right table: enrolments
type JK = "inner" | "left" | "right" | "full" | "cross";
const Venn: React.FC<{ k: JK; p: number; c: string; labels?: boolean }> = ({ k, p, c, labels }) => {
  const id = `v${k}`;
  if (k === "cross") {
    return <>{Array.from({ length: 9 }, (_, i) => { const r = Math.floor(i / 3), q = i % 3; return <rect key={i} x={52 + q * 34} y={14 + r * 34} width={28} height={28} rx={5} fill={alpha(c, 0.75)} opacity={p * 9 > i ? 1 : 0.12} />; })}{labels && <>{lab(30, 66, "×", C.text, 26)}</>}</>;
  }
  const fA = k === "left" || k === "full", fB = k === "right" || k === "full";
  return (
    <>
      <defs><clipPath id={`${id}b`}><circle cx={120} cy={62} r={46} /></clipPath></defs>
      {fA && <circle cx={80} cy={62} r={46} fill={alpha(c, 0.75 * p)} />}
      {fB && <circle cx={120} cy={62} r={46} fill={alpha(c, 0.75 * p)} />}
      {k === "inner" && <circle cx={80} cy={62} r={46} fill={alpha(c, 0.85 * p)} clipPath={`url(#${id}b)`} />}
      <circle cx={80} cy={62} r={46} fill="none" stroke={LC} strokeWidth={3} />
      <circle cx={120} cy={62} r={46} fill="none" stroke={RC} strokeWidth={3} />
      {labels && <>{lab(56, 66, "A", C.text, 16)}{lab(144, 66, "B", C.text, 16)}</>}
    </>
  );
};
const lab = (x: number, y: number, t: string, c: string, s = 10) => <text x={x} y={y} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={s} fill={c}>{t}</text>;
const J = [
  { k: "inner" as JK, n: "INNER", use: "matches only", c: C.green },
  { k: "left" as JK, n: "LEFT", use: "all of left + matches", c: C.cyan },
  { k: "right" as JK, n: "RIGHT", use: "all of right + matches", c: C.orange },
  { k: "full" as JK, n: "FULL OUTER", use: "everything, both sides", c: C.violet },
  { k: "cross" as JK, n: "CROSS", use: "every combination", c: C.yellow },
];
export const VennSvg: React.FC<{ i: number; w: number; h: number; p: number; labels?: boolean }> = ({ i, w, h, p, labels }) => <svg width={w} height={h} viewBox="0 0 200 124"><Venn k={J[i].k} p={p} c={J[i].c} labels={labels} /></svg>;

// result table: rows of [student, course]; "NULL" cells in red
const RTable: React.FC<{ rows: string[][]; at: number; c: string }> = ({ rows, at, c }) => {
  const frame = useCurrentFrame();
  const cell = (v: string, w: number, j: number) => <div key={j} style={{ width: w, padding: "10px 0", textAlign: "center", borderRadius: 12, background: v === "NULL" ? alpha(C.red, 0.2) : "rgba(255,255,255,0.06)", border: `3px solid ${v === "NULL" ? C.red : "transparent"}`, fontFamily: F, fontWeight: 800, fontSize: 36, color: v === "NULL" ? C.red : C.text }}>{v}</div>;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", gap: 8 }}>{["student", "course"].map((h, j) => <div key={h} style={{ width: 320, padding: "8px 0", textAlign: "center", borderRadius: 12, background: alpha(j ? RC : LC, 0.3), fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, color: C.text }}>{h.toUpperCase()}</div>)}</div>
      {rows.map((r, i) => { const p = ease(frame, [at + i * 6, at + i * 6 + 8], [0, 1]); return <div key={i} style={{ display: "flex", gap: 8, opacity: p, transform: `translateX(${(1 - p) * -30}px)` }}>{r.map((v, j) => cell(v, 320, j))}</div>; })}
    </div>
  );
};

// SCENE 1 — HOOK: the 5 joins build card by card within 3 s
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  return (
    <AbsoluteFill>
      <Pop x={540} y={200} at={-30}>
        <Pill color={C.red} size={30} solid>❤️ MOST LOVED INTERVIEW QUESTION</Pill>
      </Pop>
      <Pop x={540} y={310} at={-30}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: C.text, whiteSpace: "nowrap" }}>“Which <span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>SQL JOIN</span> would you use?”</div>
      </Pop>
      <div style={{ position: "absolute", left: 50, right: 50, top: 410, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {J.map((m, i) => {
          const at = -30 + i * 18;
          const p = ease(frame, [at, at + 10], [0, 1]);
          const cp = ease(frame, [at + 4, at + 24], [0, 1]);
          return (
            <div key={m.n} style={{ gridColumn: i === 4 ? "1 / 3" : undefined, opacity: p, transform: `scale(${0.85 + 0.15 * p})`, height: 250, borderRadius: 26, background: alpha(m.c, 0.12), border: `4px solid ${m.c}`, display: "flex", flexDirection: i === 4 ? "row" : "column", alignItems: "center", justifyContent: "center", gap: i === 4 ? 30 : 0 }}>
              <VennSvg i={i} w={250} h={150} p={cp} />
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: m.c }}>{m.n}</span>
                <Txt size={28} font="body">{m.use}</Txt>
              </div>
            </div>
          );
        })}
      </div>
      <Pop x={540} y={1270} at={s.sent(1).from - 4} out={s.cueS(2, "Save") - 6}>
        <Pill color={C.yellow} size={34} solid>MOST PEOPLE MIX THEM UP 😬</Pill>
      </Pop>
      <Pop x={540} y={1270} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={36}>
          <Bookmark size={36} color={C.green} />
          SAVE THIS CHEAT SHEET
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — THE TWO TABLES
const Tbl: React.FC<{ title: string; c: string; cols: string[]; rows: string[][]; at: number; hot?: number; hotAt?: number; w: number }> = ({ title, c, cols, rows, at, hot = -1, hotAt = 99999, w }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
      <Txt size={40} color={c}>{title}</Txt>
      <div style={{ display: "flex", gap: 6 }}>{cols.map((h) => <div key={h} style={{ width: w, padding: "8px 0", textAlign: "center", borderRadius: 10, background: alpha(c, 0.3), fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, color: C.text }}>{h}</div>)}</div>
      {rows.map((r, i) => {
        const p = ease(frame, [at + i * 6, at + i * 6 + 8], [0, 1]);
        const h = i === hot && frame >= hotAt;
        return <div key={i} style={{ display: "flex", gap: 6, opacity: p }}>{r.map((v, j) => <div key={j} style={{ width: w, padding: "12px 0", textAlign: "center", borderRadius: 10, background: h ? alpha(C.yellow, 0.25) : "rgba(255,255,255,0.06)", border: `3px solid ${h ? C.yellow : "transparent"}`, fontFamily: F, fontWeight: 800, fontSize: 34, color: C.text }}>{v}</div>)}</div>;
      })}
    </div>
  );
};
export const S2: React.FC = () => {
  const s = useScene("s2");
  const H = s.sent(2).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE EXAMPLE" c={C.cyan} t={<>two <span style={{ color: C.cyan }}>tables</span> 🗂️</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 40 }}>
        <Side at={s.cueS(1, "Students:") - 4}><Tbl title="STUDENTS" c={LC} cols={["name"]} rows={[["Asha"], ["Ravi"], ["Meera"]]} at={s.cueS(1, "Students:")} hot={2} hotAt={H} w={300} /></Side>
        <Side at={s.cueS(1, "enrolments:") - 4}><Tbl title="ENROLMENTS" c={RC} cols={["name", "course"]} rows={[["Asha", "ML"], ["Ravi", "SQL"], ["Kiran", "Python"]]} at={s.cueS(1, "enrolments:")} hot={2} hotAt={H} w={250} /></Side>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, display: "flex", justifyContent: "center", gap: 20 }}>
        <Side at={H}><Chip t="Meera: no course" c={C.yellow} size={34} /></Side>
        <Side at={s.cueS(2, "Kiran") - 4}><Chip t="Kiran: not a student" c={C.yellow} size={34} /></Side>
      </div>
      <Pop x={540} y={1090} at={H + 20}>
        <VennSvg i={3} w={380} h={230} p={0} labels />
      </Pop>
    </AbsoluteFill>
  );
};

// one join per scene: Venn + result table + use-it-when pill
const JoinScene: React.FC<{ id: SceneId; i: number; rows?: string[][]; tip: string; extra?: React.ReactNode }> = ({ id, i, rows, tip, extra }) => {
  const frame = useCurrentFrame();
  const s = useScene(id);
  const m = J[i];
  const p = ease(frame, [10, 34], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag={`${i + 1} / 5 · ${m.n} JOIN`} c={m.c} t={<><span style={{ color: m.c }}>{m.use}</span></>} />
      </Pop>
      <Pop x={540} y={510} at={4}>
        <VennSvg i={i} w={520} h={320} p={p} labels />
      </Pop>
      <Pop x={540} y={860} at={s.sent(1).from - 4}>
        {rows ? <RTable rows={rows} at={s.sent(1).from} c={m.c} /> : extra}
      </Pop>
      <Pop x={540} y={1180} at={s.sent(2).from - 4}>
        <Pill color={m.c} size={32} solid>{tip}</Pill>
      </Pop>
    </AbsoluteFill>
  );
};
export const S3: React.FC = () => <JoinScene id="s3" i={0} rows={[["Asha", "ML"], ["Ravi", "SQL"]]} tip="✅ ONLY COMPLETE RECORDS" />;
export const S4: React.FC = () => <JoinScene id="s4" i={1} rows={[["Asha", "ML"], ["Ravi", "SQL"], ["Meera", "NULL"]]} tip="🔍 FIND WHO'S MISSING (NULL)" />;
export const S5: React.FC = () => <JoinScene id="s5" i={2} rows={[["Asha", "ML"], ["Ravi", "SQL"], ["NULL", "Python (Kiran)"]]} tip="🔁 = A LEFT JOIN, FLIPPED" />;
export const S6: React.FC = () => <JoinScene id="s6" i={3} rows={[["Asha", "ML"], ["Ravi", "SQL"], ["Meera", "NULL"], ["NULL", "Python (Kiran)"]]} tip="⚖️ COMPARE TWO LISTS" />;
const CrossGrid: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const st = ["Asha", "Ravi", "Meera"], co = ["ML", "SQL", "Python"];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 300px)", gap: 10 }}>
      {st.flatMap((a, r) => co.map((b, q) => { const p = ease(frame, [at + (r * 3 + q) * 4, at + (r * 3 + q) * 4 + 8], [0, 1]); return <div key={a + b} style={{ opacity: p, transform: `scale(${p})`, padding: "14px 0", textAlign: "center", borderRadius: 14, background: alpha(C.yellow, 0.14), border: `3px solid ${alpha(C.yellow, 0.7)}`, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.text }}>{a} · {b}</div>; }))}
    </div>
  );
};
export const S7: React.FC = () => { const s = useScene("s7"); return <JoinScene id="s7" i={4} tip="⚠️ 3 × 3 = 9 ROWS · IT EXPLODES FAST" extra={<CrossGrid at={s.sent(1).from} />} />; };

// SCENE 8 — THE PERFECT ANSWER
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const R = [
    { k: "INNER", t: "matches only", c: C.green, w: "Inner" },
    { k: "LEFT", t: "keep all of the main table, find missing matches", c: C.cyan, w: "Left" },
    { k: "FULL", t: "compare both sides", c: C.violet, w: "Full" },
    { k: "CROSS", t: "every combination", c: C.yellow, w: "cross" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={650} at={s.sent(0).from + 8}>
        <Panel w={1000} h={600} color={C.cyan} style={{ gap: 4 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 20, padding: "16px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <VennSvg i={J.findIndex((x) => x.n.startsWith(r.k))} w={150} h={92} p={p} />
                <div style={{ width: 160, padding: "8px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>{r.k}</div>
                <Txt size={34} font="body" style={{ whiteSpace: "normal", width: 560, lineHeight: 1.2, textAlign: "left" }}>{r.t}</Txt>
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
        chips={[{ l: "inner: matches", c: C.green }, { l: "left: find missing", c: C.cyan }, { l: "cross: combos", c: C.yellow }]} />
    </AbsoluteFill>
  );
};
