// Generic data-driven reel engine (cheat sheet / interview myth). Content lives in src/data.json, written from scripts/spec.json.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bookmark } from "../components/Guide";
import { Cta } from "../components/Cta";
import { Panel, Pill, Pop, Txt } from "../components/D2";
import { ease } from "../components/Motion";
import { alpha, glowText, theme } from "../theme";
import { SceneId, useScene } from "../timing";
import DATA from "../data.json";

const C = theme.colors;
const F = theme.fonts.display;

const Stamp: React.FC<{ at: number; text: string; x?: number; y: number; c?: string; size?: number }> = ({ at, text, x = 540, y, c = C.red, size = 90 }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at - 3, at + 4], [0, 1]);
  if (frame < at - 3) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(-8deg) scale(${2 - p})`, opacity: p, padding: "12px 40px", border: `8px solid ${c}`, borderRadius: 20, fontFamily: F, fontWeight: 800, fontSize: size, color: c, background: "rgba(10,14,40,0.9)", textShadow: glowText(c, 0.5), whiteSpace: "nowrap", zIndex: 5 }}>{text}</div>;
};
const Head: React.FC<{ tag: string; c: string; t: React.ReactNode; size?: number }> = ({ tag, c, t, size = 54 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div style={{ padding: "8px 22px", borderRadius: 999, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, letterSpacing: "0.16em", color: C.ink }}>{tag}</div>
    <Txt size={size} style={{ textAlign: "center" }}>{t}</Txt>
  </div>
);
const Chip: React.FC<{ t: string; c: string; size?: number }> = ({ t, c, size = 38 }) => (
  <div style={{ padding: "12px 24px", borderRadius: 16, background: alpha(c, 0.2), border: `4px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap" }}>{t}</div>
);


const Side: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Pop x={0} y={0} at={at} anchor="left" style={{ position: "relative", transform: "none" }}>{children}</Pop>
);
const AC = C.cyan; // MAE
const SC = C.orange; // MSE
const RC = C.violet; // RMSE

// ---------------- data ----------------
type Item = { k: string; e: string; use: string; c: string };
type SceneD = { type: string; c?: string; [k: string]: any };
const D = DATA as unknown as { series: "interview" | "dsms"; items: Item[]; scenes: SceneD[] };
// title font size that keeps a line inside ~1000 px
const fit = (t: string, base = 54) => { const n = t.replace(/[*_^]/g, "").length; return n > 32 ? Math.max(36, Math.floor((base * 32) / n)) : base; };
const col = (n?: string) => (n && (C as any)[n]) || n || C.cyan;
// "**x**" → accent colour, "__x__" → red, "^^x^^" → green
const rich = (t: string, c: string): React.ReactNode =>
  t.split(/(\*\*[^*]+\*\*|__[^_]+__|\^\^[^^]+\^\^)/).map((p, i) =>
    p.startsWith("**") ? <span key={i} style={{ color: c }}>{p.slice(2, -2)}</span> :
    p.startsWith("__") ? <span key={i} style={{ color: C.red }}>{p.slice(2, -2)}</span> :
    p.startsWith("^^") ? <span key={i} style={{ color: C.green }}>{p.slice(2, -2)}</span> : <React.Fragment key={i}>{p}</React.Fragment>);
// a spoken word's frame inside sentence i, or a fallback
const useCue = (id: SceneId) => {
  const s = useScene(id);
  return (i: number, w?: string, fb?: number) => {
    if (w) { try { return s.cueS(i, w); } catch { /* fall back */ } }
    return fb ?? s.sent(Math.min(i, s.n - 1)).from;
  };
};
const SaveP: React.FC<{ at: number; y: number; t?: string }> = ({ at, y, t = "SAVE THIS" }) => (
  <Pop x={540} y={y} at={at}>
    <Pill color={C.green} size={34}><Bookmark size={34} color={C.green} />{t}</Pill>
  </Pop>
);
// the item icon: a glowing disc with a slowly turning dashed ring
const Badge: React.FC<{ e: string; c: string; size: number }> = ({ e, c, size }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "relative", width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, ${alpha(c, 0.35)} 0%, ${alpha(c, 0.08)} 70%)`, boxShadow: `0 0 ${size * 0.25}px ${alpha(c, 0.45)}` }} />
      <div style={{ position: "absolute", inset: -size * 0.08, borderRadius: "50%", border: `${Math.max(3, size * 0.025)}px dashed ${alpha(c, 0.8)}`, transform: `rotate(${frame * 0.8}deg)` }} />
      <div style={{ fontSize: size * 0.52, transform: `translateY(${Math.sin(frame * 0.08) * size * 0.03}px)` }}>{e}</div>
    </div>
  );
};

// ---------------- scene types ----------------
const HookGrid: React.FC<{ id: SceneId; d: SceneD }> = ({ id, d }) => {
  const frame = useCurrentFrame();
  const s = useScene(id);
  const cue = useCue(id);
  const n = D.items.length;
  const cols = n <= 4 ? 2 : 2;
  const rows = Math.ceil(n / cols);
  const h = Math.min(300, Math.floor((800 - (rows - 1) * 18) / rows));
  return (
    <AbsoluteFill>
      <Pop x={540} y={200} at={-30}><Pill color={col(d.tagC || "red")} size={30} solid>{d.tag}</Pill></Pop>
      <Pop x={540} y={318} at={-30}>
        <div style={{ textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: d.qSize || 58, color: C.text, lineHeight: 1.1, whiteSpace: "nowrap" }}>{(d.q as string).split("\n").map((l, i) => <div key={i}>{rich(l, C.yellow)}</div>)}</div>
      </Pop>
      <div style={{ position: "absolute", left: 50, right: 50, top: d.gridTop || 440, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {D.items.map((m, i) => {
          const at = -30 + i * Math.round(100 / n);
          const p = ease(frame, [at, at + 10], [0, 1]);
          const c = col(m.c);
          const wide = n % 2 === 1 && i === n - 1;
          return (
            <div key={m.k} style={{ gridColumn: wide ? "1 / 3" : undefined, opacity: p, transform: `scale(${0.85 + 0.15 * p})`, height: h, borderRadius: 26, background: alpha(c, 0.14), border: `4px solid ${c}`, boxShadow: `0 0 22px ${alpha(c, 0.3)}`, display: "flex", flexDirection: wide ? "row" : "column", alignItems: "center", justifyContent: "center", gap: wide ? 24 : 4, padding: "0 14px" }}>
              <div style={{ fontSize: Math.min(76, h * 0.32) }}>{m.e}</div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span style={{ fontFamily: F, fontWeight: 800, fontSize: m.k.length > 11 ? 34 : 42, color: c, whiteSpace: "nowrap" }}>{m.k}</span>
                <Txt size={27} font="body" style={{ textAlign: "center", whiteSpace: "normal", lineHeight: 1.15 }}>{m.use}</Txt>
              </div>
            </div>
          );
        })}
      </div>
      <Pop x={540} y={1265} at={s.sent(1).from - 4} out={cue(2, "Save") - 6}><Pill color={C.yellow} size={34} solid>{d.warn}</Pill></Pop>
      <SaveP at={cue(2, "Save") - 4} y={1265} t="SAVE THIS CHEAT SHEET" />
    </AbsoluteFill>
  );
};

const HookMyth: React.FC<{ id: SceneId; d: SceneD }> = ({ id, d }) => {
  const frame = useCurrentFrame();
  const s = useScene(id);
  const cue = useCue(id);
  const REJ = cue(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const c = col(d.c || "yellow");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={-30}><Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill></Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={570} at={-30}>
          <Panel w={1000} h={480} color={C.cyan} style={{ gap: 16 }}>
            <Txt size={32} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: d.qSize || 62, color: C.text, textAlign: "center", lineHeight: 1.15 }}>{(d.q as string).split("\n").map((l, i) => <div key={i}>{rich(l, C.yellow)}</div>)}</div>
          </Panel>
        </Pop>
        <Pop x={540} y={1030} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 50, color: "#0A1A3A", whiteSpace: "nowrap", textAlign: "center" }}>{(d.wrong as string).split("\n").map((l, i) => <div key={i}>{l}</div>)}</div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1040} size={110} />
      </div>
      {frame >= ANS - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={420} at={ANS}><Txt size={fit(d.reveal, 52)}>{rich(d.reveal, c)}</Txt></Pop>
          <div style={{ position: "absolute", left: 40, right: 40, top: 520, display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }}>
            {(d.chips as { e: string; t: string; c: string }[]).map((x, i) => (
              <Side key={i} at={ANS + 8 + i * 10}>
                <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "22px 34px", borderRadius: 26, background: alpha(col(x.c), 0.14), border: `4px solid ${col(x.c)}`, width: 1000, boxSizing: "border-box" }}>
                  <div style={{ fontSize: 66 }}>{x.e}</div>
                  <Txt size={42} style={{ whiteSpace: "normal", textAlign: "left" }}>{rich(x.t, col(x.c))}</Txt>
                </div>
              </Side>
            ))}
          </div>
          <SaveP at={cue(2, "Save") - 4} y={1180} t="SAVE THIS FOR YOUR INTERVIEW" />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// one cheat-sheet item: badge · name · use · example panel · ✅ / ⚠️
const ItemScene: React.FC<{ id: SceneId; d: SceneD }> = ({ id, d }) => {
  const s = useScene(id);
  const m = D.items[d.i];
  const c = col(m.c);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}><Head tag={`${d.i + 1} / ${D.items.length} · ${m.k}`} c={c} size={fit(`${d.lead || "use it for"}: ${m.use}`)} t={<>{d.lead || "use it for"}: <span style={{ color: c }}>{m.use}</span></>} /></Pop>
      <Pop x={540} y={560} at={4}><Badge e={m.e} c={c} size={320} /></Pop>
      <Pop x={540} y={900} at={s.sent(1).from - 4}>
        <Panel w={1000} h={190} color={c} style={{ flexDirection: "row", gap: 26, padding: "0 30px" }}>
          <div style={{ fontSize: 80 }}>{d.ex.e}</div>
          <Txt size={38} style={{ whiteSpace: "normal", width: 780, textAlign: "left", lineHeight: 1.2 }}>{rich(d.ex.t, c)}</Txt>
        </Panel>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center", gap: 18 }}>
        {d.good && <Side at={s.sent(Math.min(2, s.n - 1)).from - 4}><Chip t={`✅ ${d.good}`} c={C.green} size={28} /></Side>}
        {d.bad && <Side at={s.sent(Math.min(2, s.n - 1)).from + 10}><Chip t={`⚠️ ${d.bad}`} c={C.red} size={28} /></Side>}
      </div>
    </AbsoluteFill>
  );
};

// a points scene: headline + big badge (or none) + bullets, each appearing on its sentence (or word)
const PointsScene: React.FC<{ id: SceneId; d: SceneD }> = ({ id, d }) => {
  const cue = useCue(id);
  const c = col(d.c);
  const pts = d.pts as { e?: string; t: string; s: number; w?: string; c?: string }[];
  const big = d.e && pts.length <= 3;
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}><Head tag={d.tag} c={c} size={fit(d.title)} t={rich(d.title, c)} /></Pop>
      {big && <Pop x={540} y={510} at={4}><Badge e={d.e} c={c} size={260} /></Pop>}
      <div style={{ position: "absolute", left: 40, right: 40, top: big ? 720 : 390, display: "flex", flexDirection: "column", gap: big ? 20 : 24 }}>
        {pts.map((x, i) => {
          const pc = col(x.c || d.c);
          return (
            <Side key={i} at={cue(x.s, x.w) - 4}>
              <div style={{ display: "flex", alignItems: "center", gap: 26, padding: big ? "20px 30px" : "28px 32px", borderRadius: 24, background: alpha(pc, 0.12), border: `4px solid ${alpha(pc, 0.8)}`, width: 1000, boxSizing: "border-box" }}>
                {x.e && <div style={{ fontSize: big ? 60 : 76 }}>{x.e}</div>}
                <Txt size={big ? 38 : 42} style={{ whiteSpace: "normal", textAlign: "left", lineHeight: 1.2 }}>{rich(x.t, pc)}</Txt>
              </div>
            </Side>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// a two-panel compare scene: left vs right, each with emoji, title, lines
const VsScene: React.FC<{ id: SceneId; d: SceneD }> = ({ id, d }) => {
  const cue = useCue(id);
  const side = (x: any, at: number) => (
    <Side at={at}>
      <Panel w={480} h={660} color={col(x.c)} style={{ gap: 14, padding: "0 20px" }}>
        <div style={{ fontSize: 100 }}>{x.e}</div>
        <Txt size={46} color={col(x.c)}>{x.k}</Txt>
        {(x.lines as string[]).map((l, i) => <Txt key={i} size={32} font="body" style={{ whiteSpace: "normal", textAlign: "center", width: 430, lineHeight: 1.2 }}>{rich(l, col(x.c))}</Txt>)}
      </Panel>
    </Side>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}><Head tag={d.tag} c={col(d.c)} size={fit(d.title)} t={rich(d.title, col(d.c))} /></Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 390, display: "flex", justifyContent: "center", gap: 26 }}>
        {side(d.a, cue(d.a.s ?? 0, d.a.w) - 4)}
        {side(d.b, cue(d.b.s ?? 1, d.b.w) - 4)}
      </div>
      {d.foot && <Pop x={540} y={1130} at={cue(d.foot.s, d.foot.w) - 4}><Pill color={col(d.foot.c || "green")} size={32} solid>{d.foot.t}</Pill></Pop>}
    </AbsoluteFill>
  );
};

// the rule: situation → item, lit on its spoken word
const RuleScene: React.FC<{ id: SceneId; d: SceneD }> = ({ id, d }) => {
  const frame = useCurrentFrame();
  const s = useScene(id);
  const cue = useCue(id);
  const rows = d.rows as { q: string; i: number; w?: string }[];
  const gap = rows.length > 5 ? 12 : 18;
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}><Head tag={d.tag || "THE RULE"} c={C.yellow} size={fit(d.title)} t={rich(d.title, C.yellow)} /></Pop>
      <div style={{ position: "absolute", left: 50, right: 50, top: 380, display: "flex", flexDirection: "column", gap }}>
        {rows.map((r, k) => {
          const m = D.items[r.i];
          const c = col(m.c);
          const at = cue(1, r.w, s.sent(1).from + k * 25);
          const p = ease(frame, [at - 4, at + 6], [0, 1]);
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 18, padding: rows.length > 5 ? "10px 22px" : "16px 24px", borderRadius: 22, background: alpha(c, 0.08 + 0.1 * p), border: `3px solid ${alpha(c, 0.25 + 0.75 * p)}`, opacity: 0.3 + 0.7 * p, transform: `scale(${0.97 + 0.03 * p})` }}>
              <div style={{ width: 470 }}><Txt size={34} font="body" style={{ textAlign: "left", whiteSpace: "normal", lineHeight: 1.15 }}>{r.q}</Txt></div>
              <Txt size={40} color={C.dim}>→</Txt>
              <div style={{ fontSize: 50 }}>{m.e}</div>
              <Txt size={m.k.length > 11 ? 30 : 36} color={c}>{m.k}</Txt>
            </div>
          );
        })}
      </div>
      <SaveP at={cue(2, "Save") - 4} y={1170} t="SAVE THIS CHEAT SHEET" />
    </AbsoluteFill>
  );
};

const AnswerScene: React.FC<{ id: SceneId; d: SceneD }> = ({ id, d }) => {
  const frame = useCurrentFrame();
  const s = useScene(id);
  const cue = useCue(id);
  const rows = d.rows as { k: string; t: string; c: string; w?: string }[];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}><Txt size={54} color={C.yellow} glow>{D.series === "dsms" ? "REMEMBER THIS" : "IN THE INTERVIEW, SAY THIS"}</Txt></Pop>
      {d.lead && <Pop x={540} y={360} at={cue(1, d.leadW) - 4}><Txt size={fit(d.lead, 42)}>{rich(d.lead, C.yellow)}</Txt></Pop>}
      <Pop x={540} y={680} at={s.sent(0).from + 8}>
        <Panel w={1000} h={rows.length > 3 ? 580 : 520} color={C.cyan} style={{ gap: 4 }}>
          {rows.map((r, i) => {
            const at = cue(1, r.w, s.sent(1).from + i * 40);
            const p = ease(frame, [at - 2, at + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: rows.length > 3 ? "16px 0" : "22px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 240, padding: "10px 0", textAlign: "center", borderRadius: 14, background: col(r.c), fontFamily: F, fontWeight: 800, fontSize: r.k.length > 10 ? 24 : 30, color: C.ink }}>{r.k}</div>
                <Txt size={35} font="body" style={{ whiteSpace: "normal", width: 660, lineHeight: 1.22, textAlign: "left" }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1065} at={cue(2, D.series === "dsms" ? "Save" : "selected.") - 4}><Pill color={C.green} size={36} solid>{D.series === "dsms" ? "THE WHOLE TOPIC IN 3 LINES ✓" : "THE ANSWER THAT GETS YOU SELECTED ✓"}</Pill></Pop>
      <SaveP at={cue(2, "Save") - 4} y={1165} />
    </AbsoluteFill>
  );
};

const CtaScene: React.FC<{ id: SceneId; d: SceneD }> = ({ id, d }) => {
  const s = useScene(id);
  const cue = useCue(id);
  const dsms = D.series === "dsms";
  return (
    <AbsoluteFill>
      <Cta FOL={s.sent(0).from} FOLW={cue(0, "follow")} DATAW={cue(0, "more")} SIMPLE={cue(0, dsms ? "simple!" : "questions!")}
        {...(dsms ? {} : { line1: "share it & follow for more", line2: "INTERVIEW Qs!" })}
        chips={(d.chips as { l: string; c: string }[]).map((x) => ({ l: x.l, c: col(x.c) }))} />
    </AbsoluteFill>
  );
};

const TYPES: Record<string, React.FC<{ id: SceneId; d: SceneD }>> = { hookGrid: HookGrid, hookMyth: HookMyth, item: ItemScene, points: PointsScene, vs: VsScene, rule: RuleScene, answer: AnswerScene, cta: CtaScene };
export const SCENES: Record<string, React.FC> = Object.fromEntries(D.scenes.map((d, i) => {
  const id = `s${i + 1}` as SceneId;
  const T = TYPES[d.type];
  const Comp: React.FC = () => <T id={id} d={d} />;
  return [id, Comp];
}));
export const LOOK: Record<string, { a: string; b: string; accent: string }> = Object.fromEntries(D.scenes.map((d, i) => {
  const a = d.type === "item" ? col(D.items[d.i].c) : col(d.c || (i === 0 ? "cyan" : "violet"));
  return [`s${i + 1}`, { a, b: i % 2 ? C.violet : C.cyan, accent: d.type === "hookMyth" ? C.red : a }];
}));
export const ITEMS = D.items.map((m) => ({ ...m, c: col(m.c) }));
export const SERIES = D.series;
