// India's 2027 ODI World Cup XI, picked on numbers: every India men's ODI in Cricsheet from Jan 2025 to Oct 2026 (analysis/form.py).
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cue } from "../components/Sound";
import { CLAMP, Cutout, Disp, fade, Label, Serif, Shell, useP } from "../components/Ed";
import { config } from "../config";
import { theme } from "../theme";
import { scene, sentence, totalFrames, wordAt } from "../timing";

const C = theme.colors;
const GOLD = "#D9B23A";
const BLUE = "#3D8BFF";
const WHITE = "#FFFFFF";
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { easing: theme.ease.out, ...CLAMP });

/* ---------- kit ---------- */
const In: React.FC<{ at: number; out?: number; x?: number; y: number; w?: number; center?: boolean; children: React.ReactNode }> = ({ at, out, x = 70, y, w, center, children }) => {
  const frame = useCurrentFrame();
  const p = useP(at, theme.spring.heavy);
  if (frame < at - 1) return null;
  const o = interpolate(p, [0, 0.3], [0, 1], CLAMP) * (out === undefined ? 1 : 1 - fade(frame, out, 8));
  return (
    <div style={{ position: "absolute", left: center ? 0 : x, right: center ? 0 : undefined, width: center ? undefined : w, top: y, textAlign: center ? "center" : "left", opacity: o, transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px)` }}>
      {children}
    </div>
  );
};

// Full-bleed photo with a slow push-in. dark=true for the cinematic scenes, otherwise washed into the paper.
const Photo: React.FC<{ src: string; pos?: string; dark?: boolean; o?: number; from?: number }> = ({ src, pos = "50% 30%", dark, o = 0.16, from = 1.06 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const z = interpolate(frame, [0, durationInFrames], [from, from + 0.12]);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={staticFile(`photos/${src}`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z})`, ...(dark ? {} : { filter: "grayscale(0.6) blur(2px)", opacity: o * 1.6 }) }} />
      {dark ? (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,14,30,0.55) 0%, rgba(10,14,30,0.05) 30%, rgba(10,14,30,0.35) 55%, rgba(10,14,30,0.92) 80%, rgba(10,14,30,0.98) 100%)" }} />
      ) : (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,13,26,0.85) 0%, rgba(10,13,26,0.45) 45%, rgba(10,13,26,0.92) 100%)" }} />
      )}
    </AbsoluteFill>
  );
};

const Burst: React.FC<{ at: number; x: number; y: number; r?: number }> = ({ at, x, y, r = 260 }) => {
  const frame = useCurrentFrame();
  const t = (frame - at) / 22;
  if (t < 0 || t > 1) return null;
  const e = theme.ease.out(t);
  return (
    <svg width={2 * r} height={2 * r} style={{ position: "absolute", left: x - r, top: y - r, overflow: "visible", pointerEvents: "none", zIndex: 25 }}>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const r0 = r * 0.25 + r * 0.55 * e, r1 = r * 0.35 + r * 0.75 * e;
        return <line key={i} x1={r + Math.cos(a) * r0} y1={r + Math.sin(a) * r0} x2={r + Math.cos(a) * r1} y2={r + Math.sin(a) * r1} stroke={i % 2 ? C.accent : GOLD} strokeWidth={i % 2 ? 8 : 4} strokeLinecap="round" opacity={1 - t} />;
      })}
      <circle cx={r} cy={r} r={r * 0.9 * e} fill="none" stroke={GOLD} strokeWidth={6 * (1 - t)} opacity={1 - t} />
    </svg>
  );
};

const Flash: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at, at + 2, at + 10], [0, 0.8, 0], CLAMP);
  return o > 0 ? <AbsoluteFill style={{ background: "#fff", opacity: o, zIndex: 50, pointerEvents: "none" }} /> : null;
};

// A rank pill: "#2 of 10"
const Rank: React.FC<{ n: number; at: number; label: string; bad?: boolean }> = ({ n, at, label, bad }) => {
  const frame = useCurrentFrame();
  const p = useP(at, { damping: 12, stiffness: 240, mass: 0.7 });
  if (frame < at - 1) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, transform: `scale(${interpolate(p, [0, 1], [1.3, 1])})`, transformOrigin: "0% 50%", opacity: interpolate(p, [0, 0.2], [0, 1], CLAMP) }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, background: bad ? C.mute : C.accent, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 24px rgba(40,30,10,0.22)" }}>
        <Disp size={70} color={WHITE}>
          #{n}
        </Disp>
      </div>
      <Label size={24} color={C.ink} weight={900}>
        {label}
      </Label>
    </div>
  );
};

// Horizontal comparison bars: RCB vs others, value labels at bar ends.
const Bars: React.FC<{ x: number; y: number; w: number; at: number; max: number; rows: { l: string; v: number; fmt: string; hero?: boolean }[]; rowH?: number }> = ({ x, y, w, at, max, rows, rowH = 92 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      {rows.map((r, i) => {
        const p = ease(frame, at + i * 6, at + i * 6 + 20);
        const bw = (r.v / max) * w * p;
        return (
          <div key={r.l} style={{ position: "absolute", top: i * rowH, left: 0, width: w + 200, opacity: fade(frame, at + i * 6 - 2, 6) }}>
            <Label size={17} color={r.hero ? C.accent : C.ink2} weight={900}>
              {r.l}
            </Label>
            <div style={{ position: "absolute", top: 28, left: 0, width: bw, height: 40, background: r.hero ? C.accent : C.ink2, opacity: r.hero ? 1 : 0.45 }} />
            <div style={{ position: "absolute", top: 18, left: bw + 14, opacity: fade(frame, at + i * 6 + 14, 6), whiteSpace: "nowrap" }}>
              <Disp size={58} color={r.hero ? C.accent : C.ink2}>
                {r.fmt}
              </Disp>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Framed: React.FC<{ src: string; y: number; h: number; at?: number; pos?: string }> = ({ src, y, h, at = 0, pos = "50% 40%" }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const p = spring({ frame: frame - at, fps, config: { damping: 14, stiffness: 160, mass: 0.8 } });
  const z = interpolate(frame, [0, durationInFrames], [1.0, 1.08]);
  return (
    <>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(`photos/${src}`)} style={{ position: "absolute", inset: -60, width: "calc(100% + 120px)", height: "calc(100% + 120px)", objectFit: "cover", filter: "blur(36px) brightness(0.45) saturate(1.3)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 40, right: 40, top: y, height: h, overflow: "hidden", borderRadius: 18, border: `3px solid ${GOLD}`, boxShadow: "0 30px 80px rgba(0,0,0,0.6)", transform: `scale(${interpolate(p, [0, 1], [1.15, 1])})`, opacity: interpolate(p, [0, 0.2], [0, 1], CLAMP) }}>
        <Img src={staticFile(`photos/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z})` }} />
      </div>
    </>
  );
};
/* ---------- the XI ---------- */
const XI = [
  { id: "ROH", name: "Rohit Sharma", role: "Opener" },
  { id: "GIL", name: "Shubman Gill", role: "Opener · captain" },
  { id: "KOH", name: "Virat Kohli", role: "No.3" },
  { id: "IYE", name: "Shreyas Iyer", role: "No.4" },
  { id: "RAH", name: "KL Rahul", role: "Keeper · No.5" },
  { id: "HAR", name: "Hardik Pandya", role: "Pace all-rounder" },
  { id: "AXR", name: "Axar Patel", role: "Spin all-rounder" },
  { id: "KUL", name: "Kuldeep Yadav", role: "Wrist spin" },
  { id: "HRA", name: "Harshit Rana / Mohammed Siraj", role: "Pace · by pitch" },
  { id: "ARS", name: "Arshdeep Singh", role: "Left-arm pace" },
  { id: "BUM", name: "Jasprit Bumrah", role: "Spearhead" },
];

// The XI tracker along the bottom: slots fill as players are picked. `before` = picked in earlier scenes, `now` = [index, frame] picked here.
const Tracker: React.FC<{ before: number; now?: [number, number][]; y?: number }> = ({ before, now = [], y = 1215 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const W = 76, G = 10;
  const x0 = (1080 - (11 * W + 10 * G)) / 2;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, opacity: fade(frame, 2, 8) }}>
      {XI.map((p, i) => {
        const pick = i < before ? -999 : now.find(([k]) => k === i)?.[1];
        const on = pick === undefined ? 0 : pick === -999 ? 1 : spring({ frame: frame - pick, fps, config: { damping: 10, stiffness: 220, mass: 0.6 } });
        return (
          <div key={p.id} style={{ position: "absolute", left: x0 + i * (W + G), top: 0, width: W, height: W, borderRadius: W / 2, border: `3px solid ${on > 0.5 ? C.accent : "rgba(255,255,255,0.22)"}`, background: on > 0.01 ? `rgba(255,138,31,${0.9 * Math.min(1, on)})` : "rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pick !== undefined && pick !== -999 ? interpolate(on, [0, 1], [1.5, 1]) : 1})` }}>
            <Disp size={p.id === "HRA" && on > 0.5 ? 20 : 28} color={on > 0.5 ? WHITE : "rgba(255,255,255,0.35)"}>
              {on > 0.5 ? (p.id === "HRA" ? "HR/MS" : p.id) : i + 1}
            </Disp>
          </div>
        );
      })}
    </div>
  );
};

// A player reveal: big order number, name, role, stats, cut-out on the right.
const Card: React.FC<{ n: number; first: string; last: string; role: string; cut?: string; cutH?: number; cutX?: number; cutY?: number; at: number; out?: number; stats: { v: string; l: string; at: number }[]; cap?: boolean }> = ({ n, first, last, role, cut, cutH = 900, cutX = 520, cutY = 340, at, out, stats, cap }) => {
  const frame = useCurrentFrame();
  if (frame < at - 2 || (out !== undefined && frame > out + 12)) return null;
  const o = out === undefined ? 1 : 1 - fade(frame, out, 10);
  const p = ease(frame, at, at + 18);
  return (
    <div style={{ opacity: o }}>
      <div style={{ position: "absolute", left: 30, top: 200, opacity: 0.1 * p, transform: `translateX(${(1 - p) * -80}px)` }}>
        <Disp size={620} color={WHITE}>{n}</Disp>
      </div>
      {cut && <Cutout src={cut} x={cutX} y={cutY} h={cutH} at={at} from="right" fadeBottom={0.92} />}
      <In at={at} y={250}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <span style={{ display: "inline-block", background: C.accent, padding: "6px 18px 0", transform: "skewX(-8deg)" }}>
            <Disp size={52} color={WHITE}>#{n}</Disp>
          </span>
          <Label size={22} color={GOLD} weight={900} spacing="0.2em">{role}</Label>
          {cap && (
            <span style={{ display: "inline-block", width: 52, height: 52, borderRadius: 26, background: GOLD, textAlign: "center", lineHeight: "56px" }}>
              <Disp size={36} color="#0A0D1A">C</Disp>
            </span>
          )}
        </div>
      </In>
      <In at={at + 4} y={340}>
        <Disp size={70} color={C.ink2}>{first}</Disp>
        <br />
        <Disp size={140} color={WHITE}>{last}</Disp>
      </In>
      {stats.map((s, i) => (
        <In key={s.l} at={s.at} y={600 + i * 175}>
          <Disp size={120} color={i === 0 ? C.accent : WHITE}>{s.v}</Disp>
          <div style={{ marginTop: 2 }}>
            <Label size={20} color={C.ink2}>{s.l}</Label>
          </div>
        </In>
      ))}
    </div>
  );
};

/* ================= S1: the hook ================= */
const s1Beats = (fps: number) => ({
  numbers: sentence(fps, "s1", 1).from,
  star: sentence(fps, "s1", 2).from,
});
const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = s1Beats(fps);
  const hit = spring({ frame: frame - 1, fps, config: { damping: 11, stiffness: 240, mass: 0.8 } });
  const shake = frame < 12 ? Math.sin(frame * 2.7) * (12 - frame) * 1.5 : 0;
  const cuts: [string, number, number, number][] = [["rohit-cut.png", 10, 760, 760], ["kohli-kiss-cut.png", 300, 700, 820], ["bumrah-arms-cut.png", 560, 740, 780], ["gill-cut.png", 780, 760, 760]];
  return (
    <Shell enter={false}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${shake}px, ${shake * 0.5}px)` }}>
        {cuts.map(([src, x, y, h], i) => (
          <Cutout key={src} src={src} x={x} y={y} h={h} at={i * 2} from="bottom" fadeBottom={0.85} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", transform: `scale(${interpolate(hit, [0, 1], [1.8, 1])})`, opacity: interpolate(hit, [0, 0.15], [0, 1], CLAMP) }}>
        <Label size={26} color={GOLD} weight={900} spacing="0.3em">ODI World Cup · South Africa 2027</Label>
        <div style={{ marginTop: 10 }}>
          <Disp size={170} color={WHITE}>India's</Disp>
          <br />
          <Disp size={170} color={C.accent}>World Cup XI</Disp>
        </div>
      </div>
      <In at={b.numbers} center y={640}>
        <span style={{ display: "inline-block", background: BLUE, padding: "8px 26px 2px", transform: "skewX(-8deg)" }}>
          <Disp size={60} color={WHITE}>Picked purely on numbers</Disp>
        </span>
      </In>
      {frame >= b.star - 4 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", zIndex: 30 }}>
          <Stamp at={b.star + 6} text="1 superstar misses out" />
        </div>
      )}
      <Burst at={1} x={540} y={420} r={480} />
      <Flash at={0} />
    </Shell>
  );
};

const Stamp: React.FC<{ at: number; text: string }> = ({ at, text }) => {
  const frame = useCurrentFrame();
  const st = interpolate(frame, [at - 6, at], [0, 1], { easing: theme.ease.in, ...CLAMP });
  if (frame < at - 6) return null;
  return (
    <span style={{ display: "inline-block", transform: `rotate(-6deg) scale(${interpolate(st, [0, 1], [2.4, 1])})`, opacity: st, border: "7px solid #FF3B3B", padding: "8px 26px 0", background: "rgba(10,13,26,0.85)" }}>
      <Disp size={78} color="#FF3B3B">{text}</Disp>
    </span>
  );
};

/* ================= S2: the method ================= */
const s2Beats = (fps: number) => ({
  runs: wordAt(fps, "s2", "runs", 4.68),
  then: sentence(fps, "s2", 1).from,
  sa: wordAt(fps, "s2", "South", 11.44),
});
const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = s2Beats(fps);
  const metrics = ["Runs", "Average", "Strike rate", "Wickets", "Economy"];
  return (
    <Shell>
      <Photo src="kohli-18.jpg" pos="50% 30%" o={0.22} />
      <In at={2} y={250}>
        <Label size={22} color={GOLD} weight={900} spacing="0.24em">The data</Label>
        <div style={{ marginTop: 8 }}>
          <Disp size={110} color={WHITE}>Every India ODI</Disp>
          <br />
          <Disp size={110} color={C.accent}>Jan 2025 – Oct 2026</Disp>
        </div>
      </In>
      <div style={{ position: "absolute", left: 70, top: 560, display: "flex", flexWrap: "wrap", gap: 16, width: 940 }}>
        {metrics.map((m, i) => (
          <span key={m} style={{ display: "inline-block", border: `3px solid ${BLUE}`, padding: "10px 22px 6px", opacity: fade(frame, b.runs + i * 14, 6), transform: `translateY(${(1 - fade(frame, b.runs + i * 14, 6)) * 20}px)` }}>
            <Disp size={52} color={WHITE}>{m}</Disp>
          </span>
        ))}
      </div>
      <In at={b.then} y={800}>
        <Serif size={60} color={WHITE} weight={900}>Who wins in</Serif>
      </In>
      <In at={b.sa - 2} y={880}>
        <Disp size={150} color={GOLD}>South Africa?</Disp>
        <div style={{ marginTop: 6 }}>
          <Label size={22} color={C.ink2}>Bounce · seam · Oct–Nov 2027</Label>
        </div>
      </In>
    </Shell>
  );
};

/* ================= S3: openers ================= */
const s3Beats = (fps: number) => ({
  rohit: wordAt(fps, "s3", "Rohit", 0.86),
  r1111: wordAt(fps, "s3", "1", 2.38),
  r50: wordAt(fps, "s3", "50", 3.94),
  r101: wordAt(fps, "s3", "101", 5.48),
  gill: sentence(fps, "s3", 1).from,
  g1147: wordAt(fps, "s3", "1", 10.12, 1),
  g64: wordAt(fps, "s3", "64", 12.12),
});
const S3: React.FC = () => {
  const { fps } = useVideoConfig();
  const b = s3Beats(fps);
  return (
    <Shell>
      <Card n={1} first="Rohit" last="Sharma" role="Opener" cut="rohit-cut.png" at={b.rohit - 6} out={b.gill - 6} stats={[{ v: "1,111", l: "runs", at: b.r1111 - 2 }, { v: "50.5", l: "average", at: b.r50 - 2 }, { v: "101", l: "strike rate", at: b.r101 - 2 }]} />
      <Card n={2} first="Shubman" last="Gill" role="Opener" cap cut="gill-cut.png" cutX={440} at={b.gill + 4} stats={[{ v: "1,147", l: "runs", at: b.g1147 - 2 }, { v: "63.7", l: "average", at: b.g64 - 2 }]} />
      <Tracker before={0} now={[[0, b.rohit], [1, b.gill + 8]]} />
    </Shell>
  );
};

/* ================= S4: Kohli ================= */
const s4Beats = (fps: number) => ({
  kohli: wordAt(fps, "s4", "Virat", 1.78),
  more: sentence(fps, "s4", 1).from,
  n1203: wordAt(fps, "s4", "1", 7.88),
  n67: wordAt(fps, "s4", "67", 10.28),
});
const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = s4Beats(fps);
  return (
    <Shell>
      <Cutout src="kohli-kiss-cut.png" x={640} y={330} h={880} at={b.kohli - 6} from="right" fadeBottom={0.92} />
      <In at={b.kohli - 4} y={250}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <span style={{ display: "inline-block", background: C.accent, padding: "6px 18px 0", transform: "skewX(-8deg)" }}>
            <Disp size={52} color={WHITE}>#3</Disp>
          </span>
          <Label size={22} color={GOLD} weight={900} spacing="0.2em">Picks itself</Label>
        </div>
      </In>
      <In at={b.kohli} y={340}>
        <Disp size={70} color={C.ink2}>Virat</Disp>
        <br />
        <Disp size={140} color={WHITE}>Kohli</Disp>
      </In>
      <In at={b.more} y={600}>
        <Label size={20} color={C.ink2}>India's top ODI run-scorers since 2025</Label>
      </In>
      <Bars x={70} y={650} w={420} at={b.more + 10} max={1300} rowH={100} rows={[
        { l: "Kohli · avg 66.8", v: 1203, fmt: "1,203", hero: true },
        { l: "Gill · avg 63.7", v: 1147, fmt: "1,147" },
        { l: "Rohit · avg 50.5", v: 1111, fmt: "1,111" },
        { l: "Iyer · avg 41.1", v: 657, fmt: "657" },
        { l: "Rahul · avg 65.1", v: 651, fmt: "651" },
      ]} />
      <Burst at={b.n1203} x={300} y={690} r={240} />
      <Tracker before={2} now={[[2, b.kohli]]} />
      {frame < 0 && null}
    </Shell>
  );
};

/* ================= S5: Iyer + Rahul ================= */
const s5Beats = (fps: number) => ({
  iyer: 2,
  n657: wordAt(fps, "s5", "657", 2.22),
  n41: wordAt(fps, "s5", "41", 4.02),
  rahul: sentence(fps, "s5", 1).from,
  n65: wordAt(fps, "s5", "65", 8.2),
  n117: wordAt(fps, "s5", "117", 10.54),
  best: wordAt(fps, "s5", "best", 12.58),
});
const S5: React.FC = () => {
  const { fps } = useVideoConfig();
  const b = s5Beats(fps);
  return (
    <Shell>
      <Card n={4} first="Shreyas" last="Iyer" role="No.4" cut="iyer-cut.png" cutX={600} cutH={860} at={b.iyer} out={b.rahul - 6} stats={[{ v: "657", l: "runs", at: b.n657 - 2 }, { v: "41.1", l: "average", at: b.n41 - 2 }]} />
      <Card n={5} first="KL" last="Rahul" role="Keeper · finisher" cut="rahul-cut.png" cutX={560} at={b.rahul + 2} stats={[{ v: "65.1", l: "average", at: b.n65 - 2 }, { v: "117", l: "strike rate · best of India's top 5", at: b.n117 - 2 }]} />
      <Burst at={b.n117} x={200} y={850} r={240} />
      <Tracker before={3} now={[[3, b.iyer + 4], [4, b.rahul + 6]]} />
    </Shell>
  );
};

/* ================= S6: Hardik ================= */
const s6Beats = (fps: number) => ({
  seam: wordAt(fps, "s6", "seam", 2.24),
  hardik: sentence(fps, "s6", 1).from,
  breaks: wordAt(fps, "s6", "breaks", 9.54),
});
const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = s6Beats(fps);
  return (
    <Shell>
      <Photo src="hardik-ct.jpg" pos="50% 25%" o={0.2} />
      <In at={2} y={250} out={b.hardik - 4}>
        <Label size={22} color={GOLD} weight={900} spacing="0.24em">The key piece</Label>
      </In>
      <In at={b.seam - 4} y={320} out={b.hardik - 4}>
        <Disp size={190} color={WHITE}>Seam</Disp>
        <br />
        <Disp size={190} color={C.accent}>+ bounce</Disp>
      </In>
      <Card n={6} first="Hardik" last="Pandya" role="Pace all-rounder" cut="hardik-run-cut.png" cutX={480} cutY={420} cutH={780} at={b.hardik} stats={[{ v: "10 overs", l: "of seam", at: b.hardik + 30 }, { v: "+ top 7", l: "with the bat", at: b.hardik + 50 }]} />
      <In at={b.breaks - 4} y={1120}>
        <Serif size={48} weight={900} color={WHITE}>Without him, <span style={{ color: C.accent }}>the balance breaks.</span></Serif>
      </In>
      <Tracker before={5} now={[[5, b.hardik + 4]]} />
      {frame < 0 && null}
    </Shell>
  );
};

/* ================= S7: Jadeja out, Axar in ================= */
const s7Beats = (fps: number) => ({
  out: wordAt(fps, "s7", "out", 2.68),
  jad: sentence(fps, "s7", 1).from,
  n55: wordAt(fps, "s7", "55", 7.66),
  n48: wordAt(fps, "s7", "48", 10.4),
  axar: sentence(fps, "s7", 2).from,
  n42: wordAt(fps, "s7", "42", 13.36),
  five: wordAt(fps, "s7", "five", 15.82),
  n35: wordAt(fps, "s7", "35", 17.52),
  same: sentence(fps, "s7", 3).from,
});
const VsRow: React.FC<{ y: number; label: string; a: string; b: string; atA: number; atB: number; win: "a" | "b" }> = ({ y, label, a, b, atA, atB, win }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: y, height: 120, borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 4, textAlign: "center", opacity: fade(frame, atA - 2, 6) }}>
        <Label size={17} color={C.ink2}>{label}</Label>
      </div>
      <div style={{ position: "absolute", left: 0, top: 30, opacity: fade(frame, atA, 6) }}>
        <Disp size={80} color={win === "a" ? C.accent : C.mute}>{a}</Disp>
      </div>
      <div style={{ position: "absolute", right: 0, top: 30, opacity: fade(frame, atB, 6) }}>
        <Disp size={80} color={win === "b" ? C.accent : C.mute}>{b}</Disp>
      </div>
    </div>
  );
};
const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = s7Beats(fps);
  return (
    <Shell>
      <In at={2} y={250}>
        <Label size={22} color={GOLD} weight={900} spacing="0.24em">The big call</Label>
      </In>
      <div style={{ position: "absolute", left: 70, top: 300, opacity: fade(frame, 4, 8) }}>
        <Disp size={64} color={C.ink2}>Ravindra</Disp>
        <br />
        <Disp size={110} color={WHITE}>Jadeja</Disp>
      </div>
      <div style={{ position: "absolute", left: 90, top: 380 }}>{frame >= b.out - 6 && <Stamp at={b.out} text="Out" />}</div>
      <div style={{ position: "absolute", right: 70, top: 300, textAlign: "right", opacity: fade(frame, b.axar - 4, 8) }}>
        <Disp size={64} color={C.ink2}>Axar</Disp>
        <br />
        <Disp size={110} color={C.accent}>Patel</Disp>
      </div>
      <VsRow y={560} label="Balls per wicket" a="55" b="42" atA={b.n55 - 2} atB={b.n42 - 2} win="b" />
      <VsRow y={690} label="Bowling average" a="47.9" b="33.4" atA={b.n48 - 2} atB={b.n42 + 14} win="b" />
      <VsRow y={820} label="Economy" a="5.20" b="4.73" atA={b.n48 + 10} atB={b.five - 2} win="b" />
      <VsRow y={950} label="Batting average" a="29.8" b="35.0" atA={b.n48 + 20} atB={b.n35 - 2} win="b" />
      <In at={b.same - 2} center y={1095}>
        <Disp size={72} color={WHITE}>Same job. <span style={{ color: C.accent }}>Better numbers.</span></Disp>
      </In>
      <Tracker before={6} now={[[6, b.same + 4]]} />
    </Shell>
  );
};

/* ================= S8: the attack ================= */
const s8Beats = (fps: number) => ({
  kul: 2,
  n29: wordAt(fps, "s8", "29", 1.42),
  har: sentence(fps, "s8", 1).from,
  n26: wordAt(fps, "s8", "26", 8.1),
  ars: sentence(fps, "s8", 2).from,
  bum: sentence(fps, "s8", 3).from,
  first: wordAt(fps, "s8", "first", 21.5),
});
const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = s8Beats(fps);
  return (
    <Shell>
      <Card n={8} first="Kuldeep" last="Yadav" role="Wrist spin" cut="kuldeep-roar-cut.png" cutX={420} cutY={520} cutH={640} at={b.kul} out={b.har - 6} stats={[{ v: "29", l: "wickets · most by an Indian", at: b.n29 - 2 }, { v: "5.65", l: "economy", at: b.n29 + 20 }]} />
      <Card n={9} first="Harshit" last="Rana" role="Pace · shares slot 9" cut="harshit-cut.png" cutX={470} cutY={420} cutH={760} at={b.har + 2} out={b.ars - 6} stats={[{ v: "26.4", l: "balls per wicket · best Indian pacer", at: b.n26 - 2 }, { v: "26", l: "wickets", at: b.n26 + 20 }]} />
      <Card n={10} first="Arshdeep" last="Singh" role="Left-arm pace" cut="arshdeep-cut.png" cutX={640} cutH={880} at={b.ars + 2} out={b.bum - 6} stats={[{ v: "Left-arm", l: "the angle", at: b.ars + 30 }]} />
      <Card n={11} first="Jasprit" last="Bumrah" role="Spearhead" cut="bumrah-arms-cut.png" cutX={600} at={b.bum + 2} stats={[{ v: "No.1", l: "first name on the sheet", at: b.first - 2 }]} />
      <Burst at={b.first} x={300} y={680} r={260} />
      <Tracker before={7} now={[[7, b.kul + 4], [8, b.har + 6], [9, b.ars + 6], [10, b.bum + 6]]} />
      {frame < 0 && null}
    </Shell>
  );
};

/* ================= S9: Siraj ================= */
const s9Beats = (fps: number) => ({
  y2023: wordAt(fps, "s9", "2023", 1.98),
  n44: wordAt(fps, "s9", "44", 7.2),
  since: sentence(fps, "s9", 1).from,
  reserve: wordAt(fps, "s9", "shared", 12.6),
  green: wordAt(fps, "s9", "green", 16),
});
const SIRAJ: [string, number, string][] = [["2022", 24, "23.5"], ["2023", 44, "19.0"], ["2024", 3, "52.3"], ["2025", 2, "47.0"], ["2026", 4, "44.0"]];
const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = s9Beats(fps);
  const X = 110, BW = 140, G = 40, BASE = 1060, H = 480;
  return (
    <Shell>
      <In at={2} y={250}>
        <Label size={22} color={GOLD} weight={900} spacing="0.24em">And Mohammed Siraj?</Label>
        <div style={{ marginTop: 8 }}>
          <Disp size={92} color={WHITE}>ODI wickets by year</Disp>
        </div>
      </In>
      {SIRAJ.map(([y, w, avg], i) => {
        const at = i < 2 ? b.y2023 + i * 6 : b.since + (i - 2) * 6;
        const p = ease(frame, at, at + 16);
        const h = (w / 44) * H * p;
        const peak = y === "2023";
        return (
          <div key={y} style={{ position: "absolute", left: X + i * (BW + G), top: 0, width: BW, opacity: fade(frame, at - 2, 6) }}>
            <div style={{ position: "absolute", left: 0, top: BASE - h, width: BW, height: h, background: peak ? C.accent : i > 1 ? C.mute : BLUE, borderRadius: "8px 8px 0 0" }} />
            <div style={{ position: "absolute", left: 0, width: BW, top: BASE - h - 90, textAlign: "center", opacity: fade(frame, at + 12, 6) }}>
              <Disp size={70} color={peak ? C.accent : WHITE}>{w}</Disp>
            </div>
            <div style={{ position: "absolute", left: 0, width: BW, top: BASE + 12, textAlign: "center" }}>
              <Disp size={44} color={C.ink2}>{y}</Disp>
              <div><Label size={14} color={C.mute}>avg {avg}</Label></div>
            </div>
          </div>
        );
      })}
      <In at={b.n44 + 4} x={420} y={430}>
        <span style={{ display: "inline-block", border: `3px solid ${C.accent}`, padding: "6px 16px 2px" }}>
          <Label size={18} color={C.accent} weight={900}>World No.1 ODI bowler</Label>
        </span>
      </In>
      <In at={b.reserve - 4} center y={1170}>
        <span style={{ display: "inline-block", background: BLUE, padding: "8px 26px 2px", transform: "skewX(-8deg)" }}>
          <Disp size={54} color={WHITE}>Slot 9 · Harshit (flat) / Siraj (green)</Disp>
        </span>
      </In>
    </Shell>
  );
};

/* ================= S10: the team sheet ================= */
const s10Beats = (fps: number) => ({
  sheet: 2,
  agree: wordAt(fps, "s10", "Agree", 9.08),
  drop: wordAt(fps, "s10", "Drop", 10.26),
  brand: wordAt(fps, "s10", "Beyond", 12.42),
});
const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b = s10Beats(fps);
  const group = (i: number) => (i < 5 ? BLUE : i < 7 ? GOLD : C.accent);
  return (
    <Shell exit={false}>
      <In at={2} y={230}>
        <Label size={22} color={GOLD} weight={900} spacing="0.24em">India · ODI World Cup 2027</Label>
        <div style={{ marginTop: 6 }}><Disp size={96} color={WHITE}>The <span style={{ color: C.accent }}>XI</span></Disp></div>
      </In>
      {XI.map((p, i) => (
        <div key={p.id} style={{ position: "absolute", left: 70, right: 70, top: 400 + i * 74, height: 66, display: "flex", alignItems: "center", gap: 22, borderLeft: `8px solid ${group(i)}`, paddingLeft: 20, background: "rgba(255,255,255,0.04)", opacity: fade(frame, b.sheet + i * 5, 6), transform: `translateX(${(1 - fade(frame, b.sheet + i * 5, 6)) * -60}px)` }}>
          <Disp size={44} color={C.ink2}>{i + 1}</Disp>
          <Disp size={p.id === "HRA" ? 38 : 50} color={WHITE}>{p.name}{p.id === "GIL" ? " (c)" : p.id === "RAH" ? " (wk)" : ""}</Disp>
          <div style={{ marginLeft: "auto", paddingRight: 18 }}><Label size={16} color={group(i)}>{p.role}</Label></div>
        </div>
      ))}
      <In at={b.agree - 4} center y={1240}>
        <Disp size={72} color={WHITE}>Agree? <span style={{ color: C.accent }}>Drop your XI ↓</span></Disp>
      </In>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, textAlign: "center", opacity: fade(frame, b.brand, 10) }}>
        <Label size={20} color={GOLD} spacing="0.3em">{config.tagline}</Label>
        <div style={{ marginTop: 6 }}><Disp size={80} color={WHITE}>{config.series}</Disp></div>
        <div style={{ marginTop: 14 }}><Label size={14} color="rgba(255,255,255,0.5)" weight={600} spacing="0.08em">Data: Cricsheet, India men's ODIs Jan 2025 – Oct 2026 · Photos: BCCI / ICC</Label></div>
      </div>
    </Shell>
  );
};

/* ================= the contract ================= */
export const STORY = {
  scenes: [
    ["s1", S1], ["s2", S2], ["s3", S3], ["s4", S4], ["s5", S5], ["s6", S6], ["s7", S7], ["s8", S8], ["s9", S9], ["s10", S10],
  ] as [string, React.FC][],
  warmFrom: (fps: number) => totalFrames(fps) + 1000,
  mastheadOffAt: (fps: number) => scene(fps, "s10").from,
  captionsOffFrom: (fps: number) => scene(fps, "s10").from + s10Beats(fps).agree - 4,
  sfx: (fps: number): Cue[] => {
    const S = (id: string) => scene(fps, id).from;
    const b1 = s1Beats(fps), b2 = s2Beats(fps), b3 = s3Beats(fps), b4 = s4Beats(fps), b5 = s5Beats(fps), b6 = s6Beats(fps), b7 = s7Beats(fps), b8 = s8Beats(fps), b9 = s9Beats(fps), b10 = s10Beats(fps);
    const c: Cue[] = [];
    const add = (id: string, at: number, file: string, volume: number) => c.push({ at: S(id) + at, file, volume });
    ["s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10"].forEach((id) => c.push({ at: S(id) - 9, file: "swoosh.wav", volume: 0.26 }));
    add("s1", 0, "slam.wav", 0.6);
    add("s1", 0, "impact.wav", 0.6);
    add("s1", 0, "crowd.wav", 0.3);
    add("s1", b1.numbers - 2, "pop.wav", 0.3);
    add("s1", b1.star + 4, "slam.wav", 0.55);
    add("s2", b2.runs, "ticks.wav", 0.28);
    add("s2", b2.sa - 4, "impact.wav", 0.4);
    [b3.rohit, b3.gill + 8].forEach((x) => add("s3", x - 2, "slam.wav", 0.42));
    add("s4", b4.kohli - 4, "slam.wav", 0.5);
    add("s4", b4.n1203 - 2, "impact.wav", 0.45);
    add("s4", b4.n1203, "crowd.wav", 0.24);
    [b5.iyer + 4, b5.rahul + 6].forEach((x) => add("s5", x - 2, "slam.wav", 0.42));
    add("s5", b5.n117 - 2, "impact.wav", 0.4);
    add("s6", b6.seam - 4, "whip.wav", 0.3);
    add("s6", b6.hardik + 2, "slam.wav", 0.45);
    add("s7", b7.out - 4, "slam.wav", 0.55);
    add("s7", b7.out - 4, "crack.wav", 0.35);
    [b7.n55, b7.n42, b7.five, b7.n35].forEach((x) => add("s7", x - 2, "pop.wav", 0.26));
    add("s7", b7.same, "impact.wav", 0.45);
    [b8.kul + 4, b8.har + 6, b8.ars + 6, b8.bum + 6].forEach((x) => add("s8", x - 2, "slam.wav", 0.42));
    add("s8", b8.first - 2, "impact.wav", 0.45);
    add("s8", b8.first, "crowd.wav", 0.28);
    add("s9", b9.y2023, "ticks.wav", 0.24);
    add("s9", b9.n44, "pop.wav", 0.3);
    add("s9", b9.since, "crack.wav", 0.28);
    add("s9", b9.reserve - 4, "slam.wav", 0.4);
    add("s10", b10.sheet, "ticks.wav", 0.3);
    add("s10", b10.agree - 4, "impact.wav", 0.45);
    add("s10", b10.brand, "crowd.wav", 0.25);
    c.push({ at: totalFrames(fps) - Math.round(fps * 1.2), file: "pen.wav", volume: 0.25 });
    return c;
  },
};
