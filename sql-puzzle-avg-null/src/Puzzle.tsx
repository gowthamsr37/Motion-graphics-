// SQL "guess the output" puzzle reel (new short format, ~30 s): one composition-wide stage so the table, the query and the
// answer grid stay put while the narration moves from puzzle → options + countdown → reveal → share/follow.
// All beats are keyed to spoken words (timing.ts), absolute frames.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Burst, CLAMP, Confetti, ease, Mark, Pop, useBreathe } from "./components/Motion";
import { theme } from "./theme";
import { sceneRange, sceneTiming, SceneId } from "./timing";

const C = theme.colors;
const P = {
  editor: "rgba(9, 14, 34, 0.92)",
  bar: "rgba(22, 32, 72, 0.95)",
  kw: "#C084FC", // SQL keywords
  fn: "#22D3EE", // functions
  col: "#FCD34D", // column / table names
  num: "#FB923C",
  nul: "#FB5C7A",
  ok: "#34D399",
};
export const PUZZLE_GLOW = { a: "#0E7A5A", b: "#6B4F0A" };

const HANDLE = "@curious_datascientist";
const ROWS: [string, number | null][] = [["Asha", 500], ["Ravi", null], ["Meena", 300], ["Kiran", null], ["Dev", 200]];
const OPTS = [
  { k: "A", v: "200" },
  { k: "B", v: "333.33" },
  { k: "C", v: "NULL" },
  { k: "D", v: "Error" },
];
const ANSWER = 1;

const useAbs = () => {
  const { fps } = useVideoConfig();
  const T = (id: SceneId) => {
    const base = sceneRange(fps, id).from;
    const t = sceneTiming(fps, id);
    return {
      base,
      end: base + t.duration,
      sent: (i: number) => ({ from: base + t.sent(i).from, to: base + t.sent(i).to }),
      cue: (tok: string, nth = 0) => base + t.cue(tok, nth),
      cueS: (i: number, tok: string, nth = 0) => base + t.cueS(i, tok, nth),
    };
  };
  return { fps, T };
};

// ---------- small pieces ----------
const Card: React.FC<{ w: number; title: string; dot?: string; glow?: string; children: React.ReactNode }> = ({ w, title, dot = P.ok, glow, children }) => (
  <div style={{ width: w, borderRadius: 26, background: P.editor, border: `2px solid ${glow ?? C.edgeHi}`, boxShadow: glow ? `0 0 44px ${glow}55` : "0 20px 60px rgba(0,0,0,0.45)", overflow: "hidden" }}>
    <div style={{ height: 52, background: P.bar, display: "flex", alignItems: "center", gap: 12, padding: "0 22px" }}>
      {["#FB5C7A", "#FCD34D", "#34D399"].map((c) => (
        <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c, opacity: 0.9 }} />
      ))}
      <div style={{ marginLeft: 14, fontFamily: theme.fonts.mono, fontWeight: 700, fontSize: 24, color: C.dim, letterSpacing: "0.02em" }}>{title}</div>
      <div style={{ marginLeft: "auto", width: 12, height: 12, borderRadius: 6, background: dot, boxShadow: `0 0 12px ${dot}` }} />
    </div>
    {children}
  </div>
);

const Banner: React.FC<{ out: number; subOut: number }> = ({ out, subOut }) => {
  const frame = useCurrentFrame();
  const br = useBreathe(0.8, 0.6);
  const wob = Math.sin(frame / 5) * 2 * ease(frame, [0, 10, 40, 60], [0, 1, 1, 0]);
  return (
    <>
      <Pop at={0} out={out} x={540} y={300} cfg={theme.spring.pop} scaleFrom={0.5}>
        <div style={{ transform: `rotate(${wob}deg) scale(${br.s})`, background: C.yellow, color: C.ink, borderRadius: 22, padding: "14px 40px", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 64, letterSpacing: "-0.01em", whiteSpace: "nowrap", boxShadow: `0 0 50px ${C.yellow}66` }}>
          GUESS THE OUTPUT
        </div>
      </Pop>
      <Pop at={6} out={subOut} x={540} y={392} from="down" dist={20}>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 38, color: C.text, whiteSpace: "nowrap" }}>
          <span style={{ color: P.nul }}>90%</span> get this SQL wrong
        </div>
      </Pop>
    </>
  );
};

const Table: React.FC<{ SKIP: number; out: number; at: number }> = ({ SKIP, out, at }) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={at} out={out} x={540} y={662}>
      <Card w={820} title="employees" dot={C.cyan}>
        <div style={{ padding: "10px 34px 16px" }}>
          <div style={{ display: "flex", fontFamily: theme.fonts.mono, fontWeight: 700, fontSize: 26, color: C.dim, padding: "8px 0", borderBottom: `1.5px solid ${C.edge}` }}>
            <div style={{ width: 380 }}>name</div>
            <div>bonus</div>
          </div>
          {ROWS.map(([n, b], i) => {
            const rowIn = ease(frame, [at + 8 + i * 4, at + 20 + i * 4], [0, 1]);
            const isNull = b === null;
            const sk = isNull ? ease(frame, [SKIP + i * 3, SKIP + 12 + i * 3], [0, 1]) : 0;
            const lit = !isNull ? ease(frame, [SKIP + 6 + i * 3, SKIP + 18 + i * 3], [0, 1]) : 0;
            return (
              <div key={n} style={{ position: "relative", display: "flex", alignItems: "center", height: 64, opacity: rowIn * (1 - 0.6 * sk), transform: `translateX(${(1 - rowIn) * -30}px)`, fontFamily: theme.fonts.mono, fontWeight: 700, fontSize: 36 }}>
                <div style={{ width: 380, color: C.text }}>{n}</div>
                <div style={{ color: isNull ? P.nul : P.num, fontStyle: isNull ? "italic" : "normal", textShadow: lit ? `0 0 ${18 * lit}px ${P.ok}` : undefined }}>{isNull ? "NULL" : b}</div>
                {isNull && sk > 0 && (
                  <>
                    <div style={{ position: "absolute", left: 0, top: 31, height: 4, width: `${sk * 520}px`, background: P.nul, borderRadius: 2 }} />
                    <div style={{ position: "absolute", left: 560, top: 12, opacity: sk, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 26, color: C.ink, background: P.nul, borderRadius: 12, padding: "4px 14px" }}>SKIPPED</div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </Pop>
  );
};

const Code: React.FC<{ at: number; out: number; FIX: number }> = ({ at, out, FIX }) => {
  const frame = useCurrentFrame();
  const typed = Math.floor(ease(frame, [at + 4, at + 34], [0, 1], theme.ease.soft) * 100);
  const fix = ease(frame, [FIX, FIX + 14], [0, 1]);
  const caret = Math.floor(frame / 15) % 2 === 0;
  const kw = (t: string) => <span style={{ color: P.kw }}>{t}</span>;
  const line1Full = 17; // "SELECT AVG(bonus)"
  const show1 = Math.min(line1Full, Math.floor((typed / 100) * 33));
  const show2 = Math.max(0, Math.floor((typed / 100) * 33) - line1Full);
  const l1 = "SELECT AVG(bonus)".slice(0, show1);
  const l2 = "FROM employees;".slice(0, show2);
  const paint1 = (s: string) => {
    // SELECT ␣ AVG ( bonus )
    const parts: React.ReactNode[] = [];
    if (s.length) parts.push(kw(s.slice(0, 6)));
    if (s.length > 6) parts.push(s.slice(6, 7));
    if (s.length > 7) parts.push(<span style={{ color: P.fn }}>{s.slice(7, 10)}</span>);
    if (s.length > 10) parts.push(s.slice(10, 11));
    if (s.length > 11) parts.push(<span style={{ color: P.col }}>{s.slice(11, 16)}</span>);
    if (s.length > 16) parts.push(s.slice(16));
    return parts.map((x, i) => <React.Fragment key={i}>{x}</React.Fragment>);
  };
  return (
    <Pop at={at} out={out} x={540} y={1012}>
      <Card w={820} title="query.sql" dot={C.yellow} glow={fix > 0.5 ? P.ok : undefined}>
        <div style={{ padding: "22px 34px 26px", fontFamily: theme.fonts.mono, fontWeight: 800, fontSize: 46, lineHeight: 1.35, color: C.text, whiteSpace: "nowrap", position: "relative" }}>
          <div style={{ opacity: 1 - fix }}>
            <div>{paint1(l1)}{show2 === 0 && caret ? <span style={{ color: C.yellow }}>▌</span> : null}</div>
            <div>{kw(l2.slice(0, 4))}<span style={{ color: P.col }}>{l2.slice(4)}</span>{show2 > 0 && caret ? <span style={{ color: C.yellow }}>▌</span> : null}</div>
          </div>
          {fix > 0 && (
            <div style={{ position: "absolute", left: 34, top: 22, opacity: fix, fontSize: 38, lineHeight: 1.6 }}>
              <div>{kw("SELECT")} <span style={{ color: P.fn }}>AVG</span>(<span style={{ color: P.ok }}>COALESCE</span>(<span style={{ color: P.col }}>bonus</span>, <span style={{ color: P.num }}>0</span>))</div>
              <div>{kw("FROM")} <span style={{ color: P.col }}>employees</span>; <span style={{ color: C.dim }}>-- 200</span></div>
            </div>
          )}
        </div>
      </Card>
    </Pop>
  );
};

const Options: React.FC<{ at: number; ANS: number; out: number; hide: number }> = ({ at, ANS, out, hide }) => {
  const frame = useCurrentFrame();
  const scan = frame >= at + 40 && frame < ANS ? Math.floor((frame - at - 40) / 6) % 4 : -1;
  return (
    <>
      {OPTS.map((o, i) => {
        const x = i % 2 === 0 ? 335 : 745;
        const y = i < 2 ? 1186 : 1296;
        const right = i === ANSWER;
        const r = ease(frame, [ANS, ANS + 10], [0, 1]);
        const col = right ? P.ok : P.nul;
        const lit = scan === i ? 1 : 0;
        const dim = r > 0 && !right ? 1 - 0.65 * r : 1;
        const bump = right ? 1 + 0.12 * Math.sin(Math.min(1, r) * Math.PI) : 1;
        return (
          <Pop key={o.k} at={at + i * 4} out={hide} x={x} y={y} dim={dim} scaleFrom={0.6} cfg={theme.spring.pop}>
            <div style={{ transform: `scale(${bump})`, display: "flex", alignItems: "center", gap: 18, width: 380, height: 92, borderRadius: 22, padding: "0 22px", background: r > 0 && right ? P.ok : P.editor, border: `3px solid ${r > 0 ? col : lit ? C.yellow : C.edgeHi}`, boxShadow: r > 0 && right ? `0 0 50px ${P.ok}99` : lit ? `0 0 26px ${C.yellow}77` : undefined }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: r > 0 && right ? C.ink : C.yellow, color: r > 0 && right ? P.ok : C.ink, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 36 }}>{o.k}</div>
              <div style={{ fontFamily: theme.fonts.mono, fontWeight: 800, fontSize: 44, color: r > 0 && right ? C.ink : C.text, letterSpacing: "-0.02em" }}>{o.v}</div>
              {r > 0 && (
                <div style={{ marginLeft: "auto" }}>
                  <Mark kind={right ? "check" : "cross"} at={ANS + (right ? 0 : 4)} size={46} color={right ? C.ink : P.nul} width={8} />
                </div>
              )}
            </div>
          </Pop>
        );
      })}
    </>
  );
};

const Countdown: React.FC<{ CD0: number; fps: number; ANS: number }> = ({ CD0, fps, ANS }) => {
  const frame = useCurrentFrame();
  if (frame < CD0 - 6 || frame >= ANS) return null;
  const t = (frame - CD0) / fps;
  const n = Math.max(1, Math.min(3, 3 - Math.floor(Math.max(0, t))));
  const frac = Math.max(0, t) % 1;
  const ring = 1 - Math.min(1, Math.max(0, t) / 3);
  const col = n === 3 ? P.ok : n === 2 ? C.yellow : P.nul;
  const s = 1 + 0.25 * (1 - ease(frac, [0, 0.35], [0, 1]));
  const R = 64;
  const inP = ease(frame, [CD0 - 6, CD0 + 4], [0, 1]);
  return (
    <div style={{ position: "absolute", left: 856, top: 1030, transform: `translate(-50%,-50%) scale(${inP})`, zIndex: 30 }}>
      <svg width={180} height={180} viewBox="0 0 180 180">
        <circle cx={90} cy={90} r={R + 10} fill={P.editor} stroke={C.edgeHi} strokeWidth={3} />
        <circle cx={90} cy={90} r={R} fill="none" stroke={col} strokeWidth={10} strokeLinecap="round" strokeDasharray={2 * Math.PI * R} strokeDashoffset={2 * Math.PI * R * (1 - ring)} transform="rotate(-90 90 90)" style={{ filter: `drop-shadow(0 0 10px ${col})` }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.mono, fontWeight: 800, fontSize: 84, color: col, transform: `scale(${s})` }}>{n}</div>
    </div>
  );
};

const CommentHint: React.FC<{ at: number; out: number }> = ({ at, out }) => {
  const frame = useCurrentFrame();
  const b = Math.abs(Math.sin(frame / 6)) * 10;
  return (
    <Pop at={at} out={out} x={540} y={392} from="down" dist={20}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, background: C.yellow, color: C.ink, borderRadius: 999, padding: "12px 32px", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 34, whiteSpace: "nowrap", transform: `translateY(${b}px)` }}>
        <svg width={34} height={34} viewBox="0 0 24 24"><path d="M4 4h16v11H9l-5 4z" fill={C.ink} /></svg>
        COMMENT A, B, C OR D
      </div>
    </Pop>
  );
};

const Why: React.FC<{ at: number; DIV: number; out: number }> = ({ at, DIV, out }) => {
  const frame = useCurrentFrame();
  const wrong = ease(frame, [DIV + 22, DIV + 34], [0, 1]);
  return (
    <>
      <Pop at={at} out={out} x={540} y={1230} from="down">
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: theme.fonts.mono, fontWeight: 800, fontSize: 46, color: C.text, whiteSpace: "nowrap", background: P.editor, border: `3px solid ${P.ok}`, borderRadius: 24, padding: "18px 30px", boxShadow: `0 0 40px ${P.ok}55` }}>
          (<span style={{ color: P.num }}>500</span>+<span style={{ color: P.num }}>300</span>+<span style={{ color: P.num }}>200</span>) ÷ <span style={{ color: P.ok }}>3</span> = <span style={{ color: P.ok }}>333.33</span>
        </div>
      </Pop>
      <Pop at={DIV + 18} out={out} x={540} y={1336} from="down" dist={20}>
        <div style={{ position: "relative", fontFamily: theme.fonts.mono, fontWeight: 800, fontSize: 36, color: C.dim, whiteSpace: "nowrap" }}>
          not 1000 ÷ <span style={{ color: P.nul }}>5</span> = 200
          <div style={{ position: "absolute", left: -8, top: 22, height: 4, width: `${wrong * 100 + 4}%`, background: P.nul, borderRadius: 2 }} />
        </div>
      </Pop>
    </>
  );
};

const Cta: React.FC<{ at: number; FOL: number; end: number }> = ({ at, FOL, end }) => {
  const frame = useCurrentFrame();
  const tap = ease(frame, [FOL + 8, FOL + 14], [0, 1]);
  const br = useBreathe(1, 0.8);
  return (
    <>
      <Pop at={at} x={540} y={560} cfg={theme.spring.pop} scaleFrom={0.5}>
        <div style={{ textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 70, lineHeight: 1.08, color: C.text, whiteSpace: "nowrap", letterSpacing: "-0.02em" }}>
          SEND THIS TO<br />A FRIEND WHO'D<br />SAY <span style={{ color: P.nul }}>200</span>
        </div>
      </Pop>
      <Pop at={at + 10} x={540} y={850} from="down">
        <div style={{ display: "flex", gap: 18 }}>
          {["A 200", "B 333.33"].map((t, i) => (
            <div key={t} style={{ fontFamily: theme.fonts.mono, fontWeight: 800, fontSize: 36, padding: "10px 24px", borderRadius: 16, color: i ? C.ink : C.text, background: i ? P.ok : "rgba(251,92,122,0.18)", border: `2px solid ${i ? P.ok : P.nul}`, textDecoration: i ? "none" : "line-through" }}>{t}</div>
          ))}
        </div>
      </Pop>
      <Pop at={FOL - 6} x={540} y={1090} cfg={theme.spring.pop}>
        <div style={{ transform: `scale(${(1 - 0.08 * Math.sin(tap * Math.PI)) * br.s})`, background: tap > 0.5 ? P.ok : C.cyan, color: C.ink, borderRadius: 999, padding: "20px 64px", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 58, whiteSpace: "nowrap", boxShadow: `0 0 50px ${(tap > 0.5 ? P.ok : C.cyan)}88` }}>
          {tap > 0.5 ? "✓ FOLLOWING" : "+ FOLLOW"}
        </div>
      </Pop>
      <Pop at={FOL} x={540} y={1210} from="down" dist={16}>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 36, color: C.text, background: "rgba(14,24,64,0.8)", border: `2px solid ${C.edgeHi}`, borderRadius: 999, padding: "8px 28px" }}>{HANDLE}</div>
      </Pop>
      <Pop at={FOL + 6} x={540} y={1300} from="down" dist={16}>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 36, color: C.dim, whiteSpace: "nowrap" }}>a new <span style={{ color: C.yellow }}>SQL puzzle</span> every week</div>
      </Pop>
      {end > 0 && <Burst at={FOL + 12} x={540} y={1090} color={P.ok} count={14} radius={200} />}
    </>
  );
};

// ---------- the stage ----------
export const Puzzle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, T } = useAbs();
  const s1 = T("s1"), s2 = T("s2"), s3 = T("s3"), s4 = T("s4");
  const TABLE = s1.sent(1).from - 6;
  const CODE = s1.sent(2).from - 10;
  const OPT = s2.sent(0).from - 4;
  const CD0 = s2.sent(1).to + 6;
  const ANS = s3.sent(0).from + 2;
  const SKIP = s3.cue("AVG") - 2;
  const DIV = s3.cue("1000") - 4;
  const FIX = s3.cue("COALESCE.") - 10;
  const OUT = s4.base - 2;
  const shakeX = frame >= ANS && frame < ANS + 10 ? Math.sin((frame - ANS) * 2.2) * (10 - (frame - ANS)) : 0;
  return (
    <AbsoluteFill style={{ transform: `translateX(${shakeX}px)` }}>
      <Banner out={OUT} subOut={s2.sent(1).from - 6} />
      <Table at={TABLE} SKIP={SKIP} out={OUT} />
      <Code at={CODE} out={OUT} FIX={FIX} />
      <Options at={OPT} ANS={ANS} out={OUT} hide={DIV - 6} />
      <Countdown CD0={CD0} fps={fps} ANS={ANS} />
      <CommentHint at={s2.sent(1).from - 2} out={ANS} />
      {frame >= ANS && <Confetti at={ANS} x={745} y={1186} colors={[P.ok, C.yellow, C.cyan]} count={40} />}
      <Why at={DIV - 4} DIV={DIV} out={FIX - 4} />
      <Cta at={s4.sent(0).from - 4} FOL={s4.cue("follow")} end={1} />
    </AbsoluteFill>
  );
};

// keep interpolate/CLAMP imported for future tweaks without lint noise
export const _unused = [interpolate, CLAMP];
