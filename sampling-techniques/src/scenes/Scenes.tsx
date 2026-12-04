// Sampling techniques: most-loved-interview-question hook; one animated crowd of 100 shows who each method picks.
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
// THE CROWD: 10 × 10 people. Rows 0–6 = engineering (70%, cyan), rows 7–9 = arts (30%, orange).
// Clusters = 5 blocks of 2 columns (like 5 schools).
const ENG = C.cyan, ART = C.orange;
const RANDOM = [3, 17, 22, 38, 41, 56, 64, 79, 85, 92];
const STRAT = [2, 15, 23, 36, 48, 57, 61, 73, 86, 94];
const CLUSTER = Array.from({ length: 100 }, (_, i) => i).filter((i) => [2, 3, 6, 7].includes(i % 10));
const SYSTEM = [4, 14, 24, 34, 44, 54, 64, 74, 84, 94];
const CONV = [0, 1, 2, 10, 11, 12, 20, 21, 22, 30];
const Crowd: React.FC<{ picks?: number[]; at?: number; step?: number; clusters?: boolean; dim?: boolean; size?: number; you?: boolean }> = ({ picks = [], at = 1e9, step = 3, clusters, dim = true, size = 40, you }) => {
  const frame = useCurrentFrame();
  const gap = Math.round(size * 0.5);
  const cg = clusters ? Math.round(size * 0.6) : 0;
  const W = 10 * size + 9 * gap + 4 * cg;
  const pos = (i: number) => { const r = Math.floor(i / 10), c = i % 10; return { x: c * (size + gap) + Math.floor(c / 2) * cg, y: r * (size + gap) }; };
  const anyOn = picks.length > 0 && frame >= at;
  return (
    <div style={{ position: "relative", width: W, height: 10 * size + 9 * gap }}>
      {clusters ? [0, 1, 2, 3, 4].map((k) => {
        const x = k * (2 * size + 2 * gap + cg) - gap / 2;
        const lit = picks === CLUSTER && [1, 3].includes(k) && frame >= at;
        return <div key={k} style={{ position: "absolute", left: x - 4, top: -gap / 2 - 4, width: 2 * size + gap + 8 + gap / 2, height: 10 * size + 10 * gap + 8, borderRadius: 18, border: `3px dashed ${lit ? C.green : alpha(C.text, 0.3)}`, background: lit ? alpha(C.green, 0.12) : "transparent" }} />;
      }) : null}
      {Array.from({ length: 100 }, (_, i) => {
        const p = pos(i);
        const k = picks.indexOf(i);
        const on = k >= 0 ? ease(frame, [at + k * step, at + k * step + 6], [0, 1]) : 0;
        const col = Math.floor(i / 10) < 7 ? ENG : ART;
        return (
          <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: size, height: size, borderRadius: size / 2, background: col, opacity: dim && anyOn ? 0.22 + 0.78 * on : 0.85, transform: `scale(${1 + 0.35 * on})`, boxShadow: on > 0.5 ? `0 0 ${size * 0.6}px ${C.yellow}, 0 0 0 ${size * 0.12}px ${C.yellow}` : undefined }} />
        );
      })}
      {you ? <div style={{ position: "absolute", left: -size * 1.9, top: -size * 0.5, fontSize: size * 1.3 }}>🙋</div> : null}
    </div>
  );
};
const Legend: React.FC = () => (
  <div style={{ display: "flex", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}><div style={{ width: 26, height: 26, borderRadius: 13, background: ENG }} /><Txt size={28} font="body">engineering 70%</Txt></div>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}><div style={{ width: 26, height: 26, borderRadius: 13, background: ART }} /><Txt size={28} font="body">arts 30%</Txt></div>
  </div>
);

// SCENE 1 — HOOK: ❤️ most loved interview question + the 4 methods cheat sheet (+ the one to avoid), built within 4 s
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const rv = (t: number) => ease(frame, [t, t + 7], [0, 1]);
  const pop = (t: number) => ({ opacity: rv(t), transform: `scale(${0.6 + 0.4 * rv(t)})` });
  const M = [
    { i: "🎲", k: "RANDOM", d: "everyone equal chance", c: C.cyan, p: RANDOM, cl: false, t: 10 },
    { i: "🧩", k: "STRATIFIED", d: "every group, in proportion", c: C.green, p: STRAT, cl: false, t: 22 },
    { i: "🏫", k: "CLUSTER", d: "whole groups, cheap", c: C.yellow, p: CLUSTER, cl: true, t: 34 },
    { i: "📏", k: "SYSTEMATIC", d: "every 10th item", c: C.violet, p: SYSTEM, cl: false, t: 46 },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={200} at={-30}>
        <Pill color={C.red} size={32} solid>❤️ MOST LOVED INTERVIEW QUESTION</Pill>
      </Pop>
      <Pop x={540} y={300} at={-30}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 70, color: C.text, whiteSpace: "nowrap", transform: `scale(${1 + 0.02 * Math.sin(frame * 0.12)})` }}>Which <span style={{ color: C.cyan, textShadow: glowText(C.cyan, 0.5) }}>SAMPLING</span> method?</div>
      </Pop>
      <div style={{ position: "absolute", left: 40, right: 40, top: 380, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {M.map((m, i) => (
          <div key={m.k} style={{ ...pop(m.t), height: 410, borderRadius: 26, background: alpha(m.c, 0.12), border: `4px solid ${m.c}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, marginTop: Math.sin(frame * 0.07 + i * 1.6) * 5 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ fontSize: 44 }}>{m.i}</span><Txt size={44} color={m.c}>{m.k}</Txt></div>
            <Crowd picks={m.p} at={m.t + 4} step={1} clusters={m.cl} size={18} />
            <Txt size={28} font="body">{m.d}</Txt>
          </div>
        ))}
      </div>
      <Pop x={540} y={1290} at={60}>
        <div style={{ padding: "16px 34px", borderRadius: 22, background: alpha(C.red, 0.18), border: `3px solid ${C.red}`, fontFamily: F, fontWeight: 800, fontSize: 38, color: C.text, whiteSpace: "nowrap" }}>⚠️ avoid: <span style={{ color: C.red }}>convenience sampling</span></div>
      </Pop>
      <Pop x={540} y={1610} at={s.cueS(1, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS CHEAT SHEET
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — WHY SAMPLE: a big population (10 lakh voters, every bulb) → a small group that represents everyone
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const P = s.sent(1).from;
  const N = 300;
  const pick = (i: number) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v) < 0.09; };
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHY SAMPLE AT ALL?" c={C.yellow} t={<>you can't ask <span style={{ color: C.yellow }}>everyone</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 30 }}>
        <Side at={s.cueS(0, "voters,") - 4}><Panel w={460} h={170} color={C.cyan} style={{ flexDirection: "row", gap: 16 }}><span style={{ fontSize: 64 }}>🗳️</span><Txt size={36}>10 lakh voters</Txt></Panel></Side>
        <Side at={s.cueS(0, "bulb") - 4}><Panel w={460} h={170} color={C.orange} style={{ flexDirection: "row", gap: 16 }}><span style={{ fontSize: 64 }}>💡</span><Txt size={36}>every bulb</Txt></Panel></Side>
      </div>
      <Pop x={540} y={850} at={6}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(25, 30px)", gap: 8 }}>
          {Array.from({ length: N }, (_, i) => {
            const on = pick(i) ? ease(frame, [P + (i % 40), P + (i % 40) + 6], [0, 1]) : 0;
            return <div key={i} style={{ width: 30, height: 30, borderRadius: 15, background: i % 10 < 7 ? ENG : ART, opacity: frame >= P ? 0.2 + 0.8 * on : 0.8, transform: `scale(${1 + 0.4 * on})`, boxShadow: on > 0.5 ? `0 0 14px ${C.yellow}` : undefined }} />;
          })}
        </div>
      </Pop>
      <Pop x={540} y={1150} at={s.cueS(1, "decides") - 4}>
        <Pill color={C.yellow} size={34} solid>HOW YOU PICK DECIDES IF YOU'RE RIGHT</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// one technique per screen: crowd picks on sentence 0 · example on sentence 1 · use-when on sentence 2
const Tech: React.FC<{ id: `s${number}`; n: string; icon: string; k: string; c: string; picks: number[]; step?: number; clusters?: boolean; ex: React.ReactNode; use?: React.ReactNode; you?: boolean; legend?: boolean; avoid?: boolean }> = ({ id, n, icon, k, c, picks, step = 4, clusters, ex, use, you, legend, avoid }) => {
  const s = useScene(id);
  const PK = s.sent(0).from + 30;
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ padding: "8px 22px", borderRadius: 999, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, letterSpacing: "0.14em", color: C.ink }}>{n}</div>
          <span style={{ fontSize: 60 }}>{icon}</span>
          <Txt size={60} color={c} glow>{k}</Txt>
        </div>
      </Pop>
      <Pop x={540} y={650} at={4}>
        <Panel w={1000} h={620} color={c} style={{ gap: 14 }}>
          <Crowd picks={picks} at={PK} step={step} clusters={clusters} size={clusters ? 36 : legend ? 34 : 40} you={you} />
          {legend ? <Legend /> : null}
        </Panel>
      </Pop>
      <Pop x={540} y={1005} at={s.sent(1).from - 4}>
        <div style={{ width: 1000, padding: "18px 26px", boxSizing: "border-box", borderRadius: 22, background: "rgba(14,24,64,0.92)", border: `3px solid ${alpha(c, 0.6)}`, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ padding: "6px 16px", borderRadius: 12, background: avoid ? C.red : c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, color: C.ink }}>{avoid ? "WHY" : "EXAMPLE"}</div>
          <Txt size={32} font="body" style={{ whiteSpace: "normal", width: 800, lineHeight: 1.25 }}>{ex}</Txt>
        </div>
      </Pop>
      {use ? (
        <Pop x={540} y={1160} at={s.sent(2).from - 4}>
          <div style={{ width: 1000, padding: "18px 26px", boxSizing: "border-box", borderRadius: 22, background: alpha(c, 0.16), border: `3px solid ${c}`, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ padding: "6px 16px", borderRadius: 12, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, color: C.ink }}>USE WHEN</div>
            <Txt size={32} style={{ whiteSpace: "normal", width: 780, lineHeight: 1.25 }}>{use}</Txt>
          </div>
        </Pop>
      ) : null}
      {avoid ? <Stamp at={s.cueS(1, "biased.") - 2} text="BIASED" y={650} size={110} /> : null}
    </AbsoluteFill>
  );
};
export const S3: React.FC = () => <Tech id="s3" n="1" icon="🎲" k="SIMPLE RANDOM" c={C.cyan} picks={RANDOM} ex={<>pick 100 customers at random from your database</>} use={<>the population is similar throughout + you have a full list</>} legend />;
export const S4: React.FC = () => <Tech id="s4" n="2" icon="🧩" k="STRATIFIED" c={C.green} picks={STRAT} ex={<>college = 70% engineering, 30% arts → sample keeps <span style={{ color: C.green }}>7 : 3</span></>} use={<>groups differ + every group must be represented</>} legend />;
export const S5: React.FC = () => <Tech id="s5" n="3" icon="🏫" k="CLUSTER" c={C.yellow} picks={CLUSTER} step={0.4} clusters ex={<>pick 5 schools out of 100, survey <span style={{ color: C.yellow }}>every</span> student there</>} use={<>people are spread out + reaching everyone is expensive</>} />;
export const S6: React.FC = () => <Tech id="s6" n="4" icon="📏" k="SYSTEMATIC" c={C.violet} picks={SYSTEM} step={6} ex={<>check every 10th bulb off the production line</>} use={<>items come in order · ⚠️ watch for repeating patterns</>} />;
export const S7: React.FC = () => <Tech id="s7" n="AVOID" icon="⚠️" k="CONVENIENCE" c={C.red} picks={CONV} you ex={<>your friends don't represent the whole country</>} avoid />;

// SCENE 8 — STRATIFIED vs CLUSTER: a few from EVERY group vs WHOLE groups, skip the rest
const STRAT_BLOCKS = [10, 31, 52, 73, 4, 25, 66, 87, 8, 49];
export const S8: React.FC = () => {
  const s = useScene("s8");
  const A = s.cueS(1, "stratified,"), B = s.cueS(1, "cluster,");
  const side = (k: string, c: string, picks: number[], t: string, at: number, step: number) => (
    <Side at={at - 6}>
      <Panel w={490} h={620} color={c} style={{ gap: 16 }}>
        <Txt size={46} color={c} glow>{k}</Txt>
        <Crowd picks={picks} at={at} step={step} clusters size={22} />
        <Txt size={30} style={{ textAlign: "center", whiteSpace: "normal", width: 430 }}>{t}</Txt>
      </Panel>
    </Side>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE TWIST INTERVIEWERS LOVE" c={C.red} t={<><span style={{ color: C.green }}>stratified</span> or <span style={{ color: C.yellow }}>cluster</span>?</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", gap: 20 }}>
        {side("STRATIFIED", C.green, STRAT_BLOCKS, "a few from EVERY group", A, 4)}
        {side("CLUSTER", C.yellow, CLUSTER, "WHOLE groups, skip the rest", B, 0.4)}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 9 — THE PERFECT ANSWER (save)
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const R = [
    { k: "RANDOM", t: "everyone has an equal chance", c: C.cyan, w: "Random" },
    { k: "STRATIFIED", t: "keep every group's share (groups differ)", c: C.green, w: "Stratified" },
    { k: "CLUSTER", t: "whole groups, saves cost (spread out)", c: C.yellow, w: "Cluster" },
    { k: "SYSTEMATIC", t: "every 10th item from an ordered list", c: C.violet, w: "Systematic" },
    { k: "AVOID", t: "convenience sampling: biased", c: C.red, w: "avoid" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={660} at={s.sent(0).from + 8}>
        <Panel w={1000} h={660} color={C.cyan} style={{ gap: 4 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "16px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 240, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>{r.k}</div>
                <Txt size={32} font="body" style={{ whiteSpace: "normal", width: 660, lineHeight: 1.25 }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1070} at={s.cueS(2, "selected.") - 4}>
        <Pill color={C.green} size={36} solid>THE ANSWER THAT GETS YOU SELECTED ✓</Pill>
      </Pop>
      <Pop x={540} y={1170} at={s.cueS(2, "Save") - 4}>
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
        chips={[{ l: "Random", c: C.cyan }, { l: "Stratified", c: C.green }, { l: "Cluster", c: C.yellow }, { l: "Systematic", c: C.violet }]} />
    </AbsoluteFill>
  );
};
