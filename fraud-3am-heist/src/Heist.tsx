// "3 A.M. HEIST": How does your bank catch a fraud payment in 1 second? (How It Actually Works · Ep 01)
// A crime-thriller look, deliberately unlike the navy cheat-sheet reels: black + blood red, letterbox bars,
// a REC timestamp, film grain, condensed Oswald titles, IBM Plex Mono data, Special Elite case-file type.
import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { ease, rng, useSpr } from "./components/Motion";
import { theme } from "./theme";
import { captionPages, sceneRange, sceneTiming, SceneId, totalFrames } from "./timing";

export const K = {
  bg: "#060505",
  red: "#FF2A3A",
  redDeep: "#7A0912",
  white: "#F4F1EA",
  dim: "#9A948C",
  faint: "rgba(244,241,234,0.14)",
  cool: "#7FD4FF",
  amber: "#FFB020",
  ok: "#3DDC84",
  paper: "#15120F",
};
export const F = { title: "Oswald", mono: "Plex Mono", type: "Special Elite", body: "Inter" };
const EO = theme.ease.out;
const EI = theme.ease.in;

// absolute-frame timing helpers
const useAbs = () => {
  const { fps } = useVideoConfig();
  return (id: SceneId) => {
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
};

// ---------- atmosphere ----------
export const Room: React.FC<{ glow?: string; heat?: number }> = ({ glow = K.cool, heat = 0 }) => {
  const frame = useCurrentFrame();
  const flick = 1 + Math.sin(frame * 1.7) * 0.02 + (Math.floor(frame / 3) % 7 === 0 ? -0.04 : 0);
  return (
    <AbsoluteFill style={{ background: K.bg }}>
      <AbsoluteFill style={{ opacity: 0.55 * flick, background: `radial-gradient(60% 38% at 50% 44%, ${glow}33 0%, transparent 70%)` }} />
      <AbsoluteFill style={{ opacity: heat, background: `radial-gradient(80% 60% at 50% 50%, ${K.redDeep}aa 0%, transparent 75%)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, transparent 45%, rgba(0,0,0,0.85) 100%)" }} />
    </AbsoluteFill>
  );
};

export const Grain: React.FC<{ amt?: number }> = ({ amt = 0.11 }) => {
  const frame = useCurrentFrame();
  const r = rng(frame * 13 + 7);
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity: amt, backgroundImage: noise, backgroundPosition: `${Math.floor(r() * 300)}px ${Math.floor(r() * 300)}px` }}>
      {/* a film scratch now and then */}
      {Math.floor(frame / 4) % 9 === 0 && <div style={{ position: "absolute", left: 120 + r() * 840, top: 0, bottom: 0, width: 2, background: "rgba(255,255,255,0.5)" }} />}
    </AbsoluteFill>
  );
};

const pad = (n: number) => String(n).padStart(2, "0");
export const Letterbox: React.FC<{ ep?: string }> = ({ ep = "HOW IT ACTUALLY WORKS · EP 01" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = 7 * 60 + 42 + Math.floor(frame / fps);
  const ts = `03:${pad(Math.floor(sec / 60))}:${pad(sec % 60)} AM`;
  const blink = Math.floor(frame / 15) % 2 === 0;
  const bar: React.CSSProperties = { position: "absolute", left: 0, right: 0, height: 118, background: "#000", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 54px", fontFamily: F.mono, fontWeight: 700, fontSize: 30, letterSpacing: "0.08em" };
  return (
    <>
      <div style={{ ...bar, top: 0, color: K.red }}>
        <span>{ts}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 20, height: 20, borderRadius: 10, background: K.red, opacity: blink ? 1 : 0.2, boxShadow: `0 0 14px ${K.red}` }} /> REC
        </span>
      </div>
      <div style={{ ...bar, bottom: 0, color: K.dim, fontSize: 24, justifyContent: "center" }}>{ep}</div>
    </>
  );
};

// a few frames of tearing at every cut
export const Glitch: React.FC<{ at: number; dur?: number }> = ({ at, dur = 7 }) => {
  const frame = useCurrentFrame();
  const k = frame - at;
  if (k < 0 || k >= dur) return null;
  const r = rng(at * 31 + k * 7);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: r() * 1920, height: 8 + r() * 60, background: i % 2 ? `${K.red}55` : "rgba(255,255,255,0.18)", transform: `translateX(${(r() - 0.5) * 160}px)`, mixBlendMode: "screen" }} />
      ))}
      <AbsoluteFill style={{ background: "#fff", opacity: k < 2 ? 0.18 : 0 }} />
    </AbsoluteFill>
  );
};

// ---------- text ----------
const Title: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 96, color = K.white, style }) => (
  <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: size, lineHeight: 1.02, color, textTransform: "uppercase", letterSpacing: "0.01em", textAlign: "center", whiteSpace: "nowrap", textShadow: "0 6px 30px rgba(0,0,0,0.9)", ...style }}>{children}</div>
);
const Tag: React.FC<{ children: React.ReactNode; color?: string; solid?: boolean; size?: number }> = ({ children, color = K.red, solid, size = 30 }) => (
  <div style={{ display: "inline-block", fontFamily: F.mono, fontWeight: 700, fontSize: size, letterSpacing: "0.12em", padding: "8px 20px", border: `3px solid ${color}`, color: solid ? "#000" : color, background: solid ? color : "rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{children}</div>
);
// appear: fade + rise (+ optional scale), absolutely centred at x,y
const In: React.FC<{ at: number; out?: number; x: number; y: number; dy?: number; s0?: number; children: React.ReactNode; z?: number }> = ({ at, out, x, y, dy = 30, s0 = 1, children, z }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at, at + 12], [0, 1], EO);
  const o = out === undefined ? 0 : ease(frame, [out, out + 8], [0, 1], EI);
  if (p <= 0 || o >= 1) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: z, opacity: p * (1 - o), transform: `translate(-50%,-50%) translateY(${(1 - p) * dy}px) scale(${s0 + (1 - s0) * p})` }}>{children}</div>
  );
};

export const Stamp: React.FC<{ at: number; x: number; y: number; text?: string; size?: number; rot?: number }> = ({ at, x, y, text = "BLOCKED", size = 150, rot = -12 }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = ease(frame, [at, at + 6], [0, 1], EI);
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 40, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${interpolate(p, [0, 1], [2.6, 1])})`, opacity: Math.min(1, p * 2) }}>
      <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: size, lineHeight: 1, color: K.red, border: `10px solid ${K.red}`, padding: "6px 34px 12px", letterSpacing: "0.06em", background: "rgba(10,0,0,0.55)", boxShadow: `0 0 60px ${K.red}88, inset 0 0 30px ${K.red}55`, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

// ---------- the phone (scenes 1–3) ----------
const Phone: React.FC<{ w: number; children: React.ReactNode; glow: string }> = ({ w, children, glow }) => {
  const h = w * 2.05;
  return (
    <div style={{ width: w, height: h, borderRadius: w * 0.14, background: "#111", border: "3px solid #2A2A2A", padding: w * 0.035, boxShadow: `0 0 120px ${glow}55, 0 40px 80px rgba(0,0,0,0.9)` }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.11, overflow: "hidden", background: "linear-gradient(180deg,#0B1424 0%,#05070C 100%)" }}>
        <div style={{ position: "absolute", left: "50%", top: 14, width: w * 0.28, height: 30, marginLeft: -w * 0.14, borderRadius: 15, background: "#000", zIndex: 5 }} />
        {children}
      </div>
    </div>
  );
};

const Dots: React.FC<{ n: number; filled: number; color: string }> = ({ n, filled, color }) => (
  <div style={{ display: "flex", gap: 22, justifyContent: "center" }}>
    {Array.from({ length: n }, (_, i) => (
      <div key={i} style={{ width: 30, height: 30, borderRadius: 15, border: `3px solid ${color}`, background: i < filled ? color : "transparent" }} />
    ))}
  </div>
);

const Act1: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs();
  const s1 = A("s1"), s2 = A("s2"), s3 = A("s3");
  const NOTIF = s1.sent(1).from + 18;
  const BUZZ = s1.cue("isn't") - 4;
  const PAY = s2.base;
  const ARC = s2.cue("1000") - 6;
  const PIN = s2.cue("PIN") - 4;
  const OTP = s2.cue("OTP") - 4;
  const ALL = s2.cue("everything.") - 4;
  const EXC = s2.cue("Except") - 4;
  const BLK = s3.cue("BLOCKED.") - 2;
  const SMS = BLK + 26;
  const HOW = s3.sent(1).from - 6;
  const end = s3.end;
  // camera: slow push-in, then the phone drops back when the title slams
  const push = interpolate(frame, [0, end], [0.95, 1.06], { extrapolateRight: "clamp" });
  const away = ease(frame, [HOW, HOW + 14], [0, 1], EI);
  const buzz = frame >= BUZZ && frame < BUZZ + 22 ? Math.sin((frame - BUZZ) * 3.1) * 9 : 0;
  const blkShake = frame >= BLK && frame < BLK + 12 ? Math.sin((frame - BLK) * 2.3) * (12 - (frame - BLK)) * 2 : 0;
  const payP = ease(frame, [PAY, PAY + 12], [0, 1]);
  const pinN = Math.min(4, Math.max(0, Math.floor((frame - PIN) / 3)));
  const otpTxt = "4829".slice(0, Math.min(4, Math.max(0, Math.floor((frame - OTP) / 3))));
  const red = frame >= BLK;
  const flash = ease(frame, [BLK, BLK + 2, BLK + 14], [0, 0.55, 0]);
  const arc = ease(frame, [ARC, ARC + 24], [0, 1], theme.ease.inOut);
  const phoneY = frame < PAY ? 1000 : interpolate(payP, [0, 1], [1000, 1010]);
  return (
    <AbsoluteFill>
      <Room glow={red ? K.red : K.cool} heat={red ? 0.9 : ease(frame, [EXC, EXC + 20], [0, 0.4])} />
      {/* hook title, on screen from frame 0 */}
      <In at={0} out={PAY - 6} x={540} y={330} dy={0}>
        <Title size={88}>How your bank<br />catches fraud<br />in <span style={{ color: K.red }}>1 second</span></Title>
      </In>
      {/* map strip: you → them */}
      {frame >= ARC - 4 && frame < HOW + 10 && (
        <div style={{ position: "absolute", left: 90, top: 220, width: 900, height: 200, opacity: ease(frame, [ARC - 4, ARC + 6], [0, 1]) * (1 - away) * (1 - ease(frame, [EXC - 6, EXC + 4], [0, 1])) }}>
          <svg width={900} height={200} style={{ overflow: "visible" }}>
            <path d="M120 150 Q450 -40 780 150" fill="none" stroke={K.red} strokeWidth={5} strokeDasharray="14 12" pathLength={1} style={{ strokeDasharray: `${arc} 1` }} />
            <circle cx={120} cy={150} r={14} fill={K.cool} />
            <circle cx={780} cy={150} r={14 + Math.sin(frame / 4) * 3} fill={K.red} opacity={arc} />
          </svg>
          <div style={{ position: "absolute", left: 120, top: 172, transform: "translateX(-50%)", fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.cool, whiteSpace: "nowrap" }}>YOU · BENGALURU</div>
          <div style={{ position: "absolute", left: 780, top: 172, transform: "translateX(-50%)", fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.red, whiteSpace: "nowrap", opacity: arc }}>??? · 1,000 KM AWAY</div>
        </div>
      )}
      {/* the phone */}
      <div style={{ position: "absolute", left: 540, top: phoneY, transform: `translate(-50%,-50%) translateX(${buzz + blkShake}px) scale(${push * (1 - 0.25 * away)}) rotate(${buzz * 0.15}deg)`, opacity: 1 - away }}>
        <Phone w={400} glow={red ? K.red : K.cool}>
          {frame < PAY ? (
            // lock screen
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 110 }}>
              <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 26, color: "#9FB3D1" }}>Tuesday, 3 December</div>
              <div style={{ fontFamily: F.title, fontWeight: 500, fontSize: 168, color: "#E8F0FF", lineHeight: 1.05 }}>3:07</div>
              {frame >= NOTIF && (
                <div style={{ marginTop: 40, width: "88%", borderRadius: 26, padding: "18px 22px", background: "rgba(255,255,255,0.14)", transform: `translateY(${(1 - ease(frame, [NOTIF, NOTIF + 10], [0, 1], EO)) * -60}px)`, opacity: ease(frame, [NOTIF, NOTIF + 8], [0, 1]) }}>
                  <div style={{ fontFamily: F.body, fontWeight: 800, fontSize: 22, color: "#fff", display: "flex", justifyContent: "space-between" }}><span>UPI · BANK</span><span style={{ color: "#9FB3D1", fontWeight: 600 }}>now</span></div>
                  <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 26, color: "#fff", marginTop: 6 }}>IMPS transfer of <b style={{ color: K.amber }}>₹2,50,000</b> started…</div>
                </div>
              )}
            </div>
          ) : (
            // the payment screen
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 96, opacity: payP }}>
              <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: "#9FB3D1", letterSpacing: "0.1em" }}>TRANSFER TO</div>
              <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: K.white, marginTop: 6 }}>A/C ••••4821 · IMPS</div>
              <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 84, color: red ? K.red : K.white, marginTop: 30, whiteSpace: "nowrap" }}>₹2,50,000</div>
              <div style={{ marginTop: 50, fontFamily: F.mono, fontWeight: 700, fontSize: 22, color: "#9FB3D1", letterSpacing: "0.12em" }}>MPIN</div>
              <div style={{ marginTop: 14 }}><Dots n={4} filled={pinN} color={pinN === 4 ? K.ok : "#9FB3D1"} /></div>
              <div style={{ marginTop: 40, fontFamily: F.mono, fontWeight: 700, fontSize: 22, color: "#9FB3D1", letterSpacing: "0.12em" }}>OTP</div>
              <div style={{ marginTop: 12, display: "flex", gap: 14 }}>
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} style={{ width: 58, height: 70, borderRadius: 12, border: `3px solid ${otpTxt.length === 4 ? K.ok : "#3A4A66"}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 40, color: K.white }}>{otpTxt[i] ?? ""}</div>
                ))}
              </div>
              {frame >= ALL && !red && <div style={{ marginTop: 44, fontFamily: F.body, fontWeight: 800, fontSize: 26, color: "#000", background: K.ok, borderRadius: 999, padding: "14px 30px", whiteSpace: "nowrap", opacity: ease(frame, [ALL, ALL + 6], [0, 1]) }}>CONFIRM ₹2,50,000</div>}
            </div>
          )}
        </Phone>
        <Stamp at={BLK} x={0} y={0} size={124} />
      </div>
      {/* everything they had */}
      {[["PIN", PIN + 12], ["OTP", OTP + 12], ["EVERYTHING", ALL]].map(([t, at], i) => (
        <In key={t as string} at={at as number} out={EXC - 6} x={210 + i * 330} y={480} dy={20}>
          <Tag color={K.ok}>{t as string} ✓</Tag>
        </In>
      ))}
      <In at={EXC} out={BLK - 4} x={540} y={240} s0={1.3} dy={0}>
        <Title size={84} color={K.red}>Except one thing…</Title>
      </In>
      {/* the bank's SMS */}
      {frame >= SMS && frame < HOW + 10 && (
        <div style={{ position: "absolute", left: 90, right: 90, top: 190, borderRadius: 30, padding: "24px 30px", background: "rgba(28,28,30,0.96)", border: `2px solid ${K.red}`, transform: `translateY(${(1 - ease(frame, [SMS, SMS + 10], [0, 1], EO)) * -120}px)`, opacity: 1 - away }}>
          <div style={{ fontFamily: F.body, fontWeight: 800, fontSize: 26, color: K.red }}>BANK ALERT · now</div>
          <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 30, color: K.white, marginTop: 8, lineHeight: 1.3 }}>Suspicious transfer of ₹2,50,000 <b>blocked</b>. Your money is safe.</div>
        </div>
      )}
      <AbsoluteFill style={{ background: K.red, opacity: flash, mixBlendMode: "screen", pointerEvents: "none" }} />
      {/* the question */}
      <In at={HOW} x={540} y={860} s0={1.25} dy={0}>
        <Title size={150}>How did<br />the bank<br /><span style={{ color: K.red }}>know?</span></Title>
      </In>
      <Glitch at={HOW} dur={8} />
      <Glitch at={BLK} dur={6} />
    </AbsoluteFill>
  );
};

// ---------- the scatter of "your normal" (scenes 4 and 6) ----------
const X0 = 130, X1 = 960, YB = 1250, YT = 430;
const xOf = (h: number) => X0 + (h / 24) * (X1 - X0);
const yOf = (amt: number) => YB - ((Math.log10(amt) - 1) / 5) * (YB - YT);
type Pt = { h: number; a: number; g: number };
const PTS: Pt[] = (() => {
  const r = rng(2024);
  const out: Pt[] = [];
  const add = (n: number, g: number, h0: number, h1: number, a0: number, a1: number) => {
    for (let i = 0; i < n; i++) out.push({ g, h: h0 + r() * (h1 - h0), a: Math.exp(Math.log(a0) + r() * (Math.log(a1) - Math.log(a0))) });
  };
  add(38, 0, 7.6, 9.4, 140, 260); // chai
  add(22, 1, 20.4, 22.8, 320, 750); // swiggy
  add(22, 2, 8.4, 9.8, 28, 60); // metro, morning
  add(18, 2, 17.8, 19.4, 28, 60); // metro, evening
  add(30, 3, 10.5, 20.5, 90, 2400); // everything else
  return out;
})();
const GROUPS = [
  { t: "CHAI · ₹200", h: 8.5, a: 330 },
  { t: "SWIGGY", h: 21.6, a: 1250 },
  { t: "METRO", h: 13.6, a: 42 },
];
const FRAUD = { h: 3.1, a: 250000 };

const Scatter: React.FC<{ show: number[]; zoneAt: number; labels?: boolean }> = ({ show, zoneAt, labels = true }) => {
  const frame = useCurrentFrame();
  const zone = ease(frame, [zoneAt, zoneAt + 18], [0, 1], EO);
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* axes */}
        {[10, 100, 1000, 10000, 100000, 1000000].map((a) => (
          <g key={a}>
            <line x1={X0} x2={X1} y1={yOf(a)} y2={yOf(a)} stroke={K.faint} strokeWidth={1.5} strokeDasharray="4 8" />
            <text x={X0 - 14} y={yOf(a) + 9} textAnchor="end" fontFamily={F.mono} fontWeight={700} fontSize={24} fill={K.dim}>{a >= 100000 ? `₹${a / 100000}L` : a >= 1000 ? `₹${a / 1000}K` : `₹${a}`}</text>
          </g>
        ))}
        {[0, 6, 12, 18, 24].map((h) => (
          <text key={h} x={xOf(h)} y={YB + 46} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={24} fill={K.dim}>{["12AM", "6AM", "12PM", "6PM", "12AM"][h / 6]}</text>
        ))}
        <line x1={X0} x2={X1} y1={YB} y2={YB} stroke={K.dim} strokeWidth={2} />
        {/* the learned "normal" zone */}
        {zone > 0 && (
          <rect x={xOf(7)} y={yOf(3000)} width={xOf(23.3) - xOf(7)} height={yOf(22) - yOf(3000)} rx={60} fill={`${K.cool}14`} stroke={K.cool} strokeWidth={4} strokeDasharray="16 10" opacity={zone} />
        )}
        {PTS.map((p, i) => {
          const at = show[p.g];
          if (at === undefined || frame < at + (i % 12) * 1.5) return null;
          const q = ease(frame, [at + (i % 12) * 1.5, at + (i % 12) * 1.5 + 8], [0, 1], EO);
          return <circle key={i} cx={xOf(p.h)} cy={yOf(p.a)} r={9 * q} fill={K.cool} opacity={0.85} />;
        })}
      </svg>
      {labels && GROUPS.map((g, i) => show[i] !== undefined && (
        <In key={g.t} at={show[i] + 6} x={xOf(g.h)} y={yOf(g.a)} dy={10}>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.white, background: "rgba(0,0,0,0.75)", border: `2px solid ${K.cool}`, padding: "4px 14px", whiteSpace: "nowrap" }}>{g.t}</div>
        </In>
      ))}
      {zone > 0 && (
        <div style={{ position: "absolute", left: xOf(15), top: yOf(3000) - 40, transform: "translate(-50%,-50%)", opacity: zone }}>
          <Tag color={K.cool}>YOUR NORMAL</Tag>
        </div>
      )}
    </>
  );
};

const S4: React.FC = () => {
  const A = useAbs()("s4");
  return (
    <AbsoluteFill>
      <Room glow={K.cool} />
      <In at={A.base + 2} x={540} y={215}><Tag color={K.cool}>STEP 1 · LEARN YOUR NORMAL</Tag></In>
      <In at={A.base + 8} x={540} y={305}><Title size={64}>1,400 of <span style={{ color: K.cool }}>your</span> payments</Title></In>
      <Scatter show={[A.cue("Chai") - 4, A.cue("Swiggy") - 4, A.cue("metro,") - 4, A.cue("habits,") - 4]} zoneAt={A.cue("pattern.") - 6} />
    </AbsoluteFill>
  );
};

// ---------- step 2: the payment as a feature vector (scene 5) ----------
const FlagIcon: React.FC<{ c: string }> = ({ c }) => (
  <svg width={40} height={40} viewBox="0 0 24 24"><path d="M5 3v18" stroke={c} strokeWidth={2.4} strokeLinecap="round" /><path d="M5 4h12l-3 4 3 4H5z" fill={c} /></svg>
);
const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s5");
  const rows = [
    { k: "hour", v: "3", why: "you never pay after midnight", at: A.cueS(1, "3.") - 4 },
    { k: "distance_km", v: "1000", why: "a city you've never visited", at: A.cueS(2, "1,000") - 4 },
    { k: "new_device", v: "1", why: "this phone was never seen before", at: A.cueS(3, "1.") - 4 },
    { k: "amount_ratio", v: "1000", why: "₹2,50,000 ÷ your average ₹250", at: A.cueS(4, "1,000×") - 4 },
  ];
  const open = ease(frame, [A.base, A.base + 14], [0, 1], EO);
  const vec = A.cueS(4, "1,000×") + 34;
  return (
    <AbsoluteFill>
      <Room glow={K.red} heat={0.3} />
      <In at={A.base + 2} x={540} y={200}><Tag color={K.amber}>STEP 2 · TURN IT INTO FEATURES</Tag></In>
      <div style={{ position: "absolute", left: 70, right: 70, top: 270, height: 1000, transform: `translateY(${(1 - open) * 80}px) rotate(${-1 * open}deg)`, opacity: open, background: K.paper, border: "2px solid #3A332B", boxShadow: "0 40px 90px rgba(0,0,0,0.9)" }}>
        <div style={{ position: "absolute", left: 40, top: -46, background: K.red, color: "#000", fontFamily: F.mono, fontWeight: 700, fontSize: 28, padding: "8px 26px", letterSpacing: "0.12em" }}>SUSPECT FILE</div>
        <div style={{ padding: "40px 50px 0", fontFamily: F.type, fontSize: 32, color: "#D9CFC0" }}>TXN #0307-IMPS · features</div>
        <div style={{ position: "absolute", left: 50, right: 50, top: 120 }}>
          {rows.map((r) => {
            const p = ease(frame, [r.at, r.at + 10], [0, 1], EO);
            const typed = r.v.slice(0, Math.max(0, Math.floor((frame - r.at) / 2)));
            return (
              <div key={r.k} style={{ position: "relative", height: 200, borderTop: "2px dashed #3A332B", paddingTop: 26, opacity: 0.2 + 0.8 * p }}>
                <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 52, color: K.white, whiteSpace: "nowrap" }}>
                  <span style={{ color: K.cool }}>{r.k}</span> = <span style={{ color: K.red }}>{typed || "\u00a0"}</span>
                </div>
                <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 30, color: K.amber, marginTop: 10, opacity: ease(frame, [r.at + 12, r.at + 20], [0, 1]) }}>{r.why}</div>
                {frame >= r.at + 10 && (
                  <div style={{ position: "absolute", right: 0, top: 40, transform: `rotate(-8deg) scale(${interpolate(ease(frame, [r.at + 10, r.at + 15], [0, 1], EI), [0, 1], [2, 1])})`, display: "flex", alignItems: "center", gap: 8, border: `5px solid ${K.red}`, padding: "4px 14px", color: K.red, fontFamily: F.title, fontWeight: 700, fontSize: 36 }}>
                    <FlagIcon c={K.red} /> RED FLAG
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <In at={vec} x={540} y={1340}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 46, color: K.white, background: "#000", border: `3px solid ${K.cool}`, padding: "12px 30px", whiteSpace: "nowrap" }}>
          x = [<span style={{ color: K.red }}>3, 1000, 1, 1000</span>]
        </div>
      </In>
    </AbsoluteFill>
  );
};

// ---------- the z-score (scene 6) ----------
const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s6");
  const MEAN = A.cue("250,") - 4, SD = A.cue("120.") - 4, DEV = A.cue("deviation.") - 4, FAR = A.cue("₹2,50,000") - 4, Z = A.cue("2,000") - 4, IMP = A.cue("impossible.") - 2;
  // bell curve of your amounts: x = ₹0 … ₹700
  const GX0 = 110, GX1 = 970, GY = 980, H = 420;
  const xA = (a: number) => GX0 + (a / 700) * (GX1 - GX0);
  const pdf = (a: number) => Math.exp(-0.5 * ((a - 250) / 120) ** 2);
  const draw = ease(frame, [A.base + 4, A.base + 30], [0, 1], EO);
  const pts = Array.from({ length: 141 }, (_, i) => i * 5).filter((a) => a <= 700 * draw);
  const d = pts.map((a, i) => `${i ? "L" : "M"}${xA(a)} ${GY - H * pdf(a)}`).join(" ");
  const band = ease(frame, [SD, SD + 14], [0, 1], EO);
  const zoom = ease(frame, [FAR, FAR + 24], [0, 1], theme.ease.inOut);
  return (
    <AbsoluteFill>
      <Room glow={K.cool} heat={0.15} />
      <In at={A.base + 2} x={540} y={200}><Tag color={K.cool}>THE MATHS · Z-SCORE</Tag></In>
      <In at={A.base + 6} x={540} y={290}><Title size={60}>How far is <span style={{ color: K.red }}>₹2,50,000</span> from normal?</Title></In>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 1 - 0.55 * zoom }}>
        {band > 0 && <rect x={xA(130)} y={GY - H - 10} width={(xA(370) - xA(130)) * band} height={H + 10} fill={`${K.cool}22`} />}
        <path d={`${d} L${xA(pts[pts.length - 1] ?? 0)} ${GY} L${GX0} ${GY} Z`} fill={`${K.cool}18`} />
        <path d={d} fill="none" stroke={K.cool} strokeWidth={6} />
        <line x1={GX0} x2={GX1} y1={GY} y2={GY} stroke={K.dim} strokeWidth={2} />
        {[0, 250, 500].map((a) => <text key={a} x={xA(a)} y={GY + 44} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={26} fill={K.dim}>₹{a}</text>)}
        {frame >= MEAN && <line x1={xA(250)} x2={xA(250)} y1={GY} y2={GY - H - 20} stroke={K.white} strokeWidth={4} strokeDasharray="10 8" opacity={ease(frame, [MEAN, MEAN + 8], [0, 1])} />}
      </svg>
      <In at={MEAN} x={xA(250)} y={GY - H - 60}><Tag color={K.white}>AVERAGE ₹250</Tag></In>
      <In at={SD + 6} x={xA(250)} y={GY - H / 2}><div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: K.cool, background: "rgba(0,0,0,0.7)", padding: "4px 12px", whiteSpace: "nowrap" }}>± ₹120</div></In>
      <In at={DEV} x={540} y={1130}><div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 36, color: K.white, whiteSpace: "nowrap" }}>the spread = <b style={{ color: K.cool }}>1 standard deviation</b></div></In>
      {/* ₹2,50,000 is off the chart */}
      <In at={FAR} x={540} y={1050} s0={0.6}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `translateX(${(1 - zoom) * 300}px)` }}>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: K.dim, whiteSpace: "nowrap" }}>your normal ··· 2,081 × ₹120 away ···</div>
          <div style={{ width: 34, height: 34, borderRadius: 17, background: K.red, boxShadow: `0 0 24px ${K.red}` }} />
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: K.red, whiteSpace: "nowrap" }}>₹2,50,000</div>
        </div>
      </In>
      <In at={Z} x={540} y={1250} s0={1.15}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 44, color: K.white, background: "#000", border: `3px solid ${K.red}`, padding: "16px 28px", whiteSpace: "nowrap" }}>
          z = (2,50,000 − 250) ÷ 120 ≈ <span style={{ color: K.red, fontSize: 56 }}>2,081</span>
        </div>
      </In>
      <Stamp at={IMP} x={540} y={640} text="ANOMALY" size={120} rot={-8} />
    </AbsoluteFill>
  );
};

// ---------- the model (scene 7) ----------
const Gauge: React.FC<{ v: number; blocked: boolean; cy?: number; R?: number }> = ({ v, blocked, cy = 860, R = 360 }) => {
  const cx = 540;
  const ang = (x: number) => Math.PI * (1 - x);
  const pt = (x: number, r: number) => [cx + r * Math.cos(ang(x)), cy - r * Math.sin(ang(x))];
  const arc = (a: number, b: number, r: number) => { const [x1, y1] = pt(a, r); const [x2, y2] = pt(b, r); return `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`; };
  const [nx, ny] = pt(v, R - 40);
  const col = v < 0.4 ? K.ok : v < 0.9 ? K.amber : K.red;
  const [la, lb] = pt(0.9, R - 100);
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={arc(0, 0.4, R)} stroke={K.ok} strokeWidth={30} fill="none" opacity={0.85} />
        <path d={arc(0.4, 0.9, R)} stroke={K.amber} strokeWidth={30} fill="none" opacity={0.85} />
        <path d={arc(0.9, 1, R)} stroke={K.red} strokeWidth={30} fill="none" />
        {(() => { const [a, b] = pt(0.9, R + 36); const [c, d] = pt(0.9, R - 36); return <line x1={a} y1={b} x2={c} y2={d} stroke={K.white} strokeWidth={6} />; })()}
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={K.white} strokeWidth={12} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${col})` }} />
        <circle cx={cx} cy={cy} r={24} fill={K.white} />
      </svg>
      <div style={{ position: "absolute", left: la, top: lb, transform: "translate(-100%,-50%)", fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: K.white, whiteSpace: "nowrap" }}>BLOCK LINE 0.9</div>
      <div style={{ position: "absolute", left: 540, top: cy + 120, transform: "translate(-50%,-50%)", fontFamily: F.mono, fontWeight: 700, fontSize: 130, color: blocked ? K.red : col, textShadow: `0 0 40px ${col}88` }}>{v.toFixed(2)}</div>
      <div style={{ position: "absolute", left: 540, top: cy + 215, transform: "translate(-50%,-50%)", fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: K.dim, letterSpacing: "0.16em", whiteSpace: "nowrap" }}>P(FRAUD)</div>
    </>
  );
};
const TRAIN = [["₹180 · 8 AM · Bengaluru", "GENUINE"], ["₹62,000 · 2 AM · new phone", "FRAUD"], ["₹450 · 9 PM · Swiggy", "GENUINE"], ["₹35 · metro card", "GENUINE"], ["₹24,999 · 4 AM · new city", "FRAUD"], ["₹1,200 · 6 PM · Amazon", "GENUINE"]];
const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s7");
  const MODEL = A.cue("gradient") - 6, TR = A.cue("trained") - 4, SUP = A.cue("supervised") - 4, PROB = A.cue("probability") - 8;
  const V = A.cue("0.97.") - 4, BLK = A.cue("BLOCKED.") - 2, MS = A.cue("100") - 4;
  const trainOut = PROB - 4;
  const v = ease(frame, [V - 8, V + 8], [0, 0.97], EO);
  const flash = ease(frame, [BLK, BLK + 2, BLK + 14], [0, 0.5, 0]);
  const spin = frame / 3;
  return (
    <AbsoluteFill>
      <Room glow={K.amber} heat={0.25} />
      <In at={A.base + 2} x={540} y={200}><Tag color={K.amber}>STEP 3 · THE MODEL DECIDES</Tag></In>
      <In at={A.base + 6} x={540} y={290}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 42, color: K.white, border: `3px solid ${K.cool}`, padding: "10px 26px", background: "#000", whiteSpace: "nowrap" }}>x = [<span style={{ color: K.red }}>3, 1000, 1, 1000</span>]</div>
      </In>
      <In at={MODEL - 4} x={540} y={370}><svg width={40} height={60}><path d="M20 0 V48 M6 36 L20 52 L34 36" stroke={K.white} strokeWidth={5} fill="none" /></svg></In>
      <In at={MODEL} x={540} y={500} s0={0.8}>
        <div style={{ width: 760, padding: "22px 30px", border: `4px solid ${K.amber}`, background: "rgba(20,14,0,0.85)", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 26, marginBottom: 10 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <svg key={i} width={70} height={70} viewBox="0 0 70 70" style={{ transform: `rotate(${Math.sin(spin / 6 + i) * 6}deg)` }}>
                <circle cx={35} cy={10} r={8} fill={K.amber} /><circle cx={16} cy={38} r={7} fill={K.amber} /><circle cx={54} cy={38} r={7} fill={K.amber} /><circle cx={8} cy={62} r={5} fill={K.amber} /><circle cx={26} cy={62} r={5} fill={K.amber} /><circle cx={62} cy={62} r={5} fill={K.red} />
                <path d="M35 10 L16 38 M35 10 L54 38 M16 38 L8 62 M16 38 L26 62 M54 38 L62 62" stroke={K.amber} strokeWidth={2.5} />
              </svg>
            ))}
          </div>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 52, color: K.white, textTransform: "uppercase", whiteSpace: "nowrap" }}>Gradient boosting model</div>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: K.dim, marginTop: 4 }}>hundreds of small decision trees, voting</div>
        </div>
      </In>
      {/* the training data */}
      <In at={TR} out={trainOut} x={540} y={980}>
        <div style={{ width: 860, background: "#0C0C0E", border: `2px solid ${K.faint}` }}>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: K.dim, padding: "10px 20px", borderBottom: `2px solid ${K.faint}`, letterSpacing: "0.1em" }}>TRAINING DATA · MILLIONS OF PAST PAYMENTS</div>
          {TRAIN.map(([t, l], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 20px", fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: K.white, opacity: ease(frame, [TR + 6 + i * 5, TR + 14 + i * 5], [0, 1]) }}>
              <span>{t}</span><span style={{ color: l === "FRAUD" ? K.red : K.ok }}>{l}</span>
            </div>
          ))}
        </div>
      </In>
      <In at={SUP} out={trainOut} x={540} y={1300} s0={1.2}><Tag color={K.cool} solid size={34}>SUPERVISED LEARNING</Tag></In>
      {frame >= PROB && (
        <AbsoluteFill style={{ opacity: ease(frame, [PROB, PROB + 10], [0, 1]) }}>
          <Gauge v={v} blocked={frame >= BLK} cy={1010} R={300} />
        </AbsoluteFill>
      )}
      <Stamp at={BLK} x={540} y={860} size={120} />
      <In at={MS} x={540} y={1300}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 40, color: K.white, background: "#000", border: `3px solid ${K.white}`, padding: "10px 26px", whiteSpace: "nowrap" }}>
          decision time: <span style={{ color: K.ok }}>&lt; 100 ms</span>
        </div>
      </In>
      <AbsoluteFill style={{ background: K.red, opacity: flash, mixBlendMode: "screen", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

// ---------- the trap: imbalance, then anomaly detection (scene 8) ----------
const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s8");
  const DATA = A.cue("2.84") - 6, PCT = A.cue("0.17%") - 4, LAZY = A.cue("lazy") - 4, ACC = A.cue("99.8%") - 4, USE = A.cue("useless.") - 2;
  const PART2 = A.sent(4).from - 6, AN = A.cue("anomaly") - 4, FAR = A.cue("far") - 6;
  const p2 = ease(frame, [PART2, PART2 + 14], [0, 1], EO);
  const COLS = 25, ROWS = 24; // 600 dots: 1 fraud ≈ 0.17%
  const fly = ease(frame, [PART2 + 14, PART2 + 34], [0, 1], EO);
  const fx = xOf(FRAUD.h), fy = yOf(FRAUD.a), cxn = xOf(14), cyn = yOf(220);
  const line = ease(frame, [FAR, FAR + 20], [0, 1], EO);
  return (
    <AbsoluteFill>
      <Room glow={p2 > 0.5 ? K.cool : K.ok} heat={0.15} />
      {p2 < 1 && (
        <AbsoluteFill style={{ opacity: 1 - p2 }}>
          <In at={A.base + 2} x={540} y={200}><Tag color={K.amber}>THE TRAP · IMBALANCED DATA</Tag></In>
          <In at={DATA} x={540} y={290}><Title size={56}>2,84,807 real card payments</Title></In>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: COLS * ROWS }, (_, i) => {
              const c = i % COLS, r = Math.floor(i / COLS);
              const isF = i === 337;
              const at = DATA + (r + c) * 0.5;
              if (frame < at) return null;
              const red = isF && frame >= PCT;
              return <circle key={i} cx={120 + c * 35} cy={380 + r * 26} r={red ? 13 + Math.sin(frame / 3) * 2 : 8} fill={red ? K.red : "rgba(127,212,255,0.55)"} style={red ? { filter: `drop-shadow(0 0 10px ${K.red})` } : undefined} />;
            })}
          </svg>
          <In at={PCT} x={540} y={1035}><div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: K.white, whiteSpace: "nowrap" }}>only <span style={{ color: K.red }}>492 (0.17%)</span> were fraud</div></In>
          <In at={LAZY} x={540} y={1150}>
            <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 36, color: K.white, background: "#000", border: `3px solid ${K.faint}`, padding: "10px 24px", whiteSpace: "nowrap" }}>lazy model: always say "not fraud"</div>
          </In>
          <In at={ACC} x={540} y={1250} s0={1.3}><div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 96, color: K.ok, whiteSpace: "nowrap" }}>ACCURACY 99.8%</div></In>
          <Stamp at={USE} x={540} y={1375} text="USELESS" size={80} rot={-6} />
        </AbsoluteFill>
      )}
      {p2 > 0 && (
        <AbsoluteFill style={{ opacity: p2 }}>
          <In at={PART2} x={540} y={200}><Tag color={K.cool}>SO BANKS ALSO USE</Tag></In>
          <In at={AN} x={540} y={300} s0={1.2} dy={0}><Title size={84} color={K.red}>Anomaly detection</Title></In>
          <Scatter show={[PART2 - 40, PART2 - 40, PART2 - 40, PART2 - 40]} zoneAt={PART2 - 40} labels={false} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {line > 0 && <line x1={cxn} y1={cyn} x2={cxn + (fx - cxn) * line} y2={cyn + (fy - cyn) * line} stroke={K.red} strokeWidth={5} strokeDasharray="12 10" />}
            {fly > 0 && <circle cx={fx} cy={interpolate(fly, [0, 1], [180, fy])} r={20 + Math.sin(frame / 3) * 3} fill={K.red} style={{ filter: `drop-shadow(0 0 18px ${K.red})` }} />}
            {line >= 1 && <circle cx={fx} cy={fy} r={20 + ((frame - FAR) % 24) * 2.5} fill="none" stroke={K.red} strokeWidth={4} opacity={1 - ((frame - FAR) % 24) / 24} />}
          </svg>
          {fly > 0.9 && <div style={{ position: "absolute", left: fx + 40, top: fy - 70, fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.red, whiteSpace: "nowrap" }}>₹2,50,000 · 3:07 AM</div>}
          {line > 0.6 && <div style={{ position: "absolute", left: (cxn + fx) / 2 + 30, top: (cyn + fy) / 2 + 40, transform: "rotate(37deg)", fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.white, background: "rgba(0,0,0,0.75)", padding: "4px 12px", whiteSpace: "nowrap" }}>FAR FROM NORMAL</div>}
          {line >= 1 && <Stamp at={FAR + 20} x={xOf(8.5)} y={yOf(FRAUD.a) + 120} text="FLAGGED" size={70} rot={-8} />}
        </AbsoluteFill>
      )}
      <Glitch at={PART2} dur={7} />
    </AbsoluteFill>
  );
};

// ---------- the algorithms that find anomalies (scene 9) ----------
const ALGO_PTS = (() => {
  const r = rng(77);
  const g = () => { let s = 0; for (let k = 0; k < 6; k++) s += r(); return s - 3; };
  return Array.from({ length: 46 }, () => ({ x: 400 + g() * 85, y: 360 + g() * 70 }));
})();
const AF = { x: 770, y: 110 }; // the fraud point inside every mini-plot
const ALGOS = [
  { n: "Isolation Forest", c: K.amber, take: "few cuts to isolate = anomaly" },
  { n: "Local Outlier Factor", c: K.cool, take: "no neighbours nearby = anomaly" },
  { n: "Autoencoder", c: "#C084FC", take: "can't rebuild it = anomaly" },
  { n: "One-Class SVM", c: K.ok, take: "outside the boundary = anomaly" },
];
const MiniPts: React.FC<{ hi?: number }> = ({ hi }) => (
  <>
    {ALGO_PTS.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={9} fill={hi === i ? K.white : K.cool} opacity={hi === i ? 1 : 0.75} />)}
    <circle cx={AF.x} cy={AF.y} r={15} fill={K.red} style={{ filter: `drop-shadow(0 0 10px ${K.red})` }} />
  </>
);
const SAlgos: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s9");
  const start = [1, 3, 5, 7].map((i) => A.sent(i).from - 6);
  const phase = frame < start[0] ? -1 : frame < start[1] ? 0 : frame < start[2] ? 1 : frame < start[3] ? 2 : 3;
  const ph = phase >= 0 ? start[phase] : A.base;
  const pin = ease(frame, [ph, ph + 12], [0, 1], EO);
  const W = 860, H = 560, OX = 110, OY = 470;
  const ISO = A.cue("2.") - 4, NB = A.cue("neighbours") - 6, HUGE = A.cue("huge:") - 4, BND = A.cue("boundary") - 6, FLG = A.cue("flagged.") - 4;
  const box = (children: React.ReactNode) => (
    <svg width={W} height={H} style={{ position: "absolute", left: OX, top: OY, opacity: pin, overflow: "visible" }}>
      <rect x={0} y={0} width={W} height={H} fill="rgba(10,10,12,0.9)" stroke={K.faint} strokeWidth={2} />
      {children}
    </svg>
  );
  let viz: React.ReactNode = null;
  if (phase === 0) {
    // isolation forest: random cuts; the fraud is alone after 2 cuts, a normal point needs ~9
    const t0 = A.sent(2).from;
    const cuts = [
      { v: true, at: 700 }, { v: false, at: 190 }, { v: true, at: 300 }, { v: false, at: 450 }, { v: true, at: 470 },
      { v: false, at: 300 }, { v: true, at: 380 }, { v: false, at: 380 }, { v: true, at: 430 },
    ];
    const n = Math.max(0, Math.min(cuts.length, Math.floor((frame - t0) / 9)));
    const iso = ease(frame, [ISO, ISO + 10], [0, 1]);
    viz = box(
      <>
        {cuts.slice(0, n).map((c, i) => c.v
          ? <line key={i} x1={c.at} x2={c.at} y1={i < 2 ? 0 : 190} y2={H} stroke={i < 2 ? K.amber : K.dim} strokeWidth={i < 2 ? 5 : 3} />
          : <line key={i} y1={c.at} y2={c.at} x1={i < 2 ? 700 : 0} x2={i < 2 ? W : 700} stroke={i < 2 ? K.amber : K.dim} strokeWidth={i < 2 ? 5 : 3} />)}
        {iso > 0 && <rect x={700} y={0} width={W - 700} height={190} fill={`${K.red}30`} stroke={K.red} strokeWidth={4} opacity={iso} />}
        <MiniPts hi={7} />
        {iso > 0 && <text x={680} y={120} textAnchor="end" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={K.red} opacity={iso}>fraud: 2 cuts</text>}
        <text x={20} y={H - 24} fontFamily={F.mono} fontWeight={700} fontSize={28} fill={K.white}>normal point: {Math.max(2, n)} cuts…</text>
      </>,
    );
  } else if (phase === 1) {
    // local outlier factor: neighbours inside a radius
    const nb = ease(frame, [start[1] + 10, start[1] + 24], [0, 1], EO);
    const fr = ease(frame, [NB, NB + 14], [0, 1], EO);
    const c0 = ALGO_PTS[7];
    const inside = ALGO_PTS.filter((p) => Math.hypot(p.x - c0.x, p.y - c0.y) < 95).length - 1;
    viz = box(
      <>
        <circle cx={c0.x} cy={c0.y} r={95 * nb} fill={`${K.cool}22`} stroke={K.cool} strokeWidth={4} />
        <circle cx={AF.x} cy={AF.y} r={95 * fr} fill={`${K.red}18`} stroke={K.red} strokeWidth={4} strokeDasharray="10 8" />
        <MiniPts hi={7} />
        {nb > 0.5 && <text x={c0.x} y={c0.y + 140} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={K.cool}>{inside} neighbours</text>}
        {fr > 0.5 && <text x={AF.x - 20} y={AF.y + 140} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={K.red}>0 neighbours</text>}
      </>,
    );
  } else if (phase === 2) {
    // autoencoder: squeeze and rebuild; normal rebuilds well, the fraud doesn't
    const isFraud = frame >= HUGE;
    const L = [5, 3, 2, 3, 5], X = [90, 250, 430, 610, 770];
    const node = (l: number, k: number) => ({ x: X[l], y: H / 2 + (k - (L[l] - 1) / 2) * 78 - 20 });
    const inV = isFraud ? [0.15, 0.95, 0.2, 1, 0.9] : [0.55, 0.3, 0.6, 0.35, 0.5];
    const outV = isFraud ? [0.5, 0.35, 0.55, 0.3, 0.45] : [0.53, 0.32, 0.58, 0.37, 0.5];
    const flow = ((frame - start[2]) % 30) / 30;
    viz = box(
      <>
        {L.slice(0, -1).map((n, l) => Array.from({ length: n }, (_, a) => Array.from({ length: L[l + 1] }, (_, b) => {
          const p = node(l, a), q = node(l + 1, b);
          return <line key={`${l}-${a}-${b}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="rgba(192,132,252,0.35)" strokeWidth={2} />;
        })))}
        {L.map((n, l) => Array.from({ length: n }, (_, k) => { const p = node(l, k); return <circle key={`${l}-${k}`} cx={p.x} cy={p.y} r={l === 2 ? 20 : 16} fill={l === 0 || l === 4 ? "#1A1A1E" : "#C084FC"} stroke="#C084FC" strokeWidth={3} />; }))}
        {[0, 4].map((l) => Array.from({ length: 5 }, (_, k) => { const p = node(l, k); const v = l === 0 ? inV[k] : outV[k]; const bad = isFraud && l === 4 && Math.abs(inV[k] - outV[k]) > 0.3; return <rect key={`b${l}${k}`} x={l === 0 ? p.x - 80 : p.x + 26} y={p.y - 10} width={54 * v} height={20} fill={bad ? K.red : l === 0 && isFraud ? K.red : K.cool} />; }))}
        <circle cx={X[0] + (X[4] - X[0]) * flow} cy={H / 2 - 20} r={8} fill={K.white} opacity={0.8} />
        <text x={X[0]} y={36} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={24} fill={K.dim}>input</text>
        <text x={X[2]} y={36} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={24} fill={K.dim}>squeeze</text>
        <text x={X[4]} y={36} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={24} fill={K.dim}>rebuild</text>
        <text x={W / 2} y={H - 26} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={32} fill={isFraud ? K.red : K.ok}>{isFraud ? "fraud · rebuild error 0.91" : "normal · rebuild error 0.02"}</text>
      </>,
    );
  } else if (phase === 3) {
    // one-class SVM: a tight boundary around normal
    const b = ease(frame, [BND, BND + 24], [0, 1], theme.ease.inOut);
    const f = ease(frame, [FLG, FLG + 10], [0, 1]);
    viz = box(
      <>
        <path d="M250 330 C250 220 360 230 420 235 C520 240 580 290 570 370 C560 460 470 480 400 478 C300 476 250 430 250 330 Z" fill={`${K.ok}14`} stroke={K.ok} strokeWidth={5} strokeDasharray="1" pathLength={1} style={{ strokeDasharray: `${b} 1` }} />
        <MiniPts />
        {f > 0 && <circle cx={AF.x} cy={AF.y} r={15 + 30 * f} fill="none" stroke={K.red} strokeWidth={4} opacity={1 - f * 0.5} />}
        {b > 0.9 && <text x={410} y={H - 30} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={28} fill={K.ok}>your normal</text>}
        {f > 0 && <text x={AF.x - 10} y={AF.y + 70} textAnchor="end" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={K.red} opacity={f}>outside = flagged</text>}
      </>,
    );
  }
  return (
    <AbsoluteFill>
      <Room glow={phase >= 0 ? ALGOS[phase].c : K.cool} heat={0.15} />
      {phase === -1 && (
        <>
          <In at={A.base + 2} x={540} y={330}><Title size={80}>Which algorithms<br />find <span style={{ color: K.red }}>anomalies?</span></Title></In>
          {ALGOS.map((a, i) => (
            <In key={a.n} at={A.base + 14 + i * 5} x={540} y={600 + i * 120}>
              <div style={{ width: 760, display: "flex", alignItems: "center", gap: 22, border: `3px solid ${a.c}`, padding: "16px 26px", background: "rgba(0,0,0,0.6)" }}>
                <span style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 40, color: a.c }}>0{i + 1}</span>
                <span style={{ fontFamily: F.title, fontWeight: 700, fontSize: 50, color: K.white, textTransform: "uppercase" }}>{a.n}</span>
              </div>
            </In>
          ))}
        </>
      )}
      {phase >= 0 && (
        <>
          <div style={{ position: "absolute", left: 540, top: 215, transform: "translate(-50%,-50%)", opacity: pin }}><Tag color={ALGOS[phase].c}>ANOMALY ALGORITHM · {phase + 1} / 4</Tag></div>
          <div style={{ position: "absolute", left: 540, top: 330, transform: `translate(-50%,-50%) scale(${0.9 + 0.1 * pin})`, opacity: pin }}><Title size={92} color={ALGOS[phase].c}>{ALGOS[phase].n}</Title></div>
          {viz}
          <div style={{ position: "absolute", left: 540, top: 1110, transform: "translate(-50%,-50%)", opacity: ease(frame, [ph + 30, ph + 40], [0, 1]), fontFamily: F.mono, fontWeight: 700, fontSize: 36, color: K.white, background: "#000", border: `3px solid ${ALGOS[phase].c}`, padding: "10px 26px", whiteSpace: "nowrap" }}>{ALGOS[phase].take}</div>
          <Glitch at={ph} dur={6} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ---------- the hardest choice (scene 9) ----------
const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s10");
  const STRICT = A.cue("strict,") - 6, LOOSE = A.cue("loose,") - 6, TWO = A.cue("two") - 6;
  const PREC = A.cue("Precision:") - 4, REC = A.cue("Recall:") - 4;
  const knob = frame < STRICT ? 0.5 : frame < LOOSE ? 0.5 + 0.42 * ease(frame, [STRICT, STRICT + 14], [0, 1], EO) : frame < TWO ? 0.92 - 0.84 * ease(frame, [LOOSE, LOOSE + 14], [0, 1], EO) : 0.08 + 0.52 * ease(frame, [TWO, TWO + 14], [0, 1], EO);
  const TX0 = 140, TX1 = 940;
  const card = (at: number, y: number, title: string, amt: string, verdict: string, vc: string, label: string) => (
    <In at={at} out={TWO} x={540} y={y}>
      <div style={{ width: 880, display: "flex", alignItems: "center", gap: 28, padding: "24px 34px", background: "rgba(20,20,22,0.92)", border: `3px solid ${vc}` }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: vc, letterSpacing: "0.12em" }}>{label}</div>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 56, color: K.white, textTransform: "uppercase" }}>{title}</div>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 32, color: K.dim }}>{amt}</div>
        </div>
        <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 52, color: vc, border: `6px solid ${vc}`, padding: "4px 18px", transform: "rotate(-6deg)" }}>{verdict}</div>
      </div>
    </In>
  );
  const metric = (at: number, y: number, name: string, c: string, q: string, num: string, res: string) => (
    <In at={at} x={540} y={y}>
      <div style={{ width: 900, borderLeft: `8px solid ${c}`, paddingLeft: 26, background: "rgba(0,0,0,0.55)", paddingTop: 14, paddingBottom: 14 }}>
        <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 60, color: c, textTransform: "uppercase" }}>{name}</div>
        <div style={{ fontFamily: F.body, fontWeight: 600, fontSize: 32, color: K.white, lineHeight: 1.3 }}>{q}</div>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 32, color: K.dim, marginTop: 10, opacity: ease(frame, [at + 24, at + 34], [0, 1]) }}>{num} = <span style={{ color: c }}>{res}</span></div>
      </div>
    </In>
  );
  return (
    <AbsoluteFill>
      <Room glow={K.amber} heat={0.2} />
      <In at={A.base + 2} x={540} y={200}><Tag color={K.amber}>THE HARDEST CHOICE</Tag></In>
      <In at={A.base + 6} x={540} y={290}><Title size={64}>Where do you draw the line?</Title></In>
      <div style={{ position: "absolute", left: TX0, top: 410, width: TX1 - TX0, height: 14, borderRadius: 7, background: `linear-gradient(90deg, ${K.ok}, ${K.amber}, ${K.red})`, opacity: ease(frame, [A.base + 6, A.base + 16], [0, 1]) }} />
      <div style={{ position: "absolute", left: TX0 + knob * (TX1 - TX0), top: 417, width: 60, height: 60, marginLeft: -30, marginTop: -30, borderRadius: 30, background: K.white, boxShadow: "0 0 30px rgba(255,255,255,0.6)", opacity: ease(frame, [A.base + 6, A.base + 16], [0, 1]) }} />
      <div style={{ position: "absolute", left: TX0, top: 456, fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.ok }}>LOOSE</div>
      <div style={{ position: "absolute", right: 1080 - TX1, top: 456, fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.red }}>STRICT</div>
      {card(STRICT + 6, 700, "Your Goa trip", "₹18,000 · flight tickets", "BLOCKED", K.amber, "TOO STRICT · FALSE ALARM")}
      {card(LOOSE + 6, 980, "The thief", "₹2,50,000 · 3:07 AM", "APPROVED", K.red, "TOO LOOSE · MISSED FRAUD")}
      {metric(PREC, 700, "Precision", K.cool, "Of the payments we blocked, how many were really fraud?", "80 fraud ÷ 100 blocked", "80%")}
      {metric(REC, 1020, "Recall", K.red, "Of all the frauds, how many did we catch?", "90 caught ÷ 100 frauds", "90%")}
    </AbsoluteFill>
  );
};

// ---------- end (scene 10) ----------
const S10: React.FC = () => {
  const frame = useCurrentFrame();
  const A = useAbs()("s11");
  const FOL = A.cue("follow") - 4;
  const tap = ease(frame, [FOL + 10, FOL + 16], [0, 1]);
  const bob = Math.sin(frame / 8) * 6;
  return (
    <AbsoluteFill>
      <Room glow={K.red} heat={0.3} />
      <In at={A.base + 2} x={540} y={410} s0={1.2} dy={0}><Title size={106}>Would <span style={{ color: K.red }}>your</span><br />payment get<br />flagged?</Title></In>
      <In at={A.cue("Comment") - 4} x={540} y={760}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, transform: `translateY(${bob}px)`, background: K.white, color: "#000", padding: "18px 36px", fontFamily: F.title, fontWeight: 700, fontSize: 46, textTransform: "uppercase", whiteSpace: "nowrap" }}>
          <svg width={46} height={46} viewBox="0 0 24 24"><path d="M4 4h16v11H9l-5 4z" fill="#000" /></svg>
          Comment your weirdest purchase
        </div>
      </In>
      <In at={FOL} x={540} y={1000} s0={0.7} dy={0}>
        <div style={{ transform: `scale(${1 - 0.08 * Math.sin(tap * Math.PI)})`, background: tap > 0.5 ? K.white : K.red, color: tap > 0.5 ? "#000" : K.white, padding: "22px 80px", fontFamily: F.title, fontWeight: 700, fontSize: 64, letterSpacing: "0.04em", whiteSpace: "nowrap", boxShadow: `0 0 60px ${K.red}99` }}>
          {tap > 0.5 ? "✓ FOLLOWING" : "+ FOLLOW"}
        </div>
      </In>
      <In at={FOL + 4} x={540} y={1120}><div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 36, color: K.white }}>@curious_datascientist</div></In>
      <In at={A.cue("2") - 4} x={540} y={1250}>
        <div style={{ textAlign: "center", border: `2px solid ${K.faint}`, padding: "16px 30px", background: "rgba(0,0,0,0.6)" }}>
          <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 24, color: K.red, letterSpacing: "0.16em" }}>NEXT · EPISODE 02</div>
          <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 46, color: K.white, textTransform: "uppercase", marginTop: 6 }}>How Instagram picks your next reel</div>
        </div>
      </In>
    </AbsoluteFill>
  );
};

// ---------- captions: thriller subtitles ----------
export const Subs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pages = captionPages(fps);
  const i = pages.findIndex((p, k) => frame >= p.from - 1 && frame < (pages[k + 1] && pages[k + 1].from - p.to < 4 ? pages[k + 1].from - 1 : p.to + 3));
  if (i < 0) return null;
  const page = pages[i];
  const o = ease(frame, [page.from - 1, page.from + 3], [0, 1]);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1478, display: "flex", justifyContent: "center", flexWrap: "wrap", columnGap: 16, opacity: o, fontFamily: F.title, fontWeight: 700, fontSize: 56, lineHeight: 1.15, textTransform: "uppercase", letterSpacing: "0.01em" }}>
      {page.words.map((w, k) => {
        const next = page.words[k + 1];
        const spoken = frame >= w.from - 1;
        const active = spoken && !(next && frame >= next.from - 1);
        return (
          <span key={k} style={{ color: active ? K.red : spoken ? K.white : "rgba(244,241,234,0.45)", textShadow: "0 0 3px #000, 0 4px 16px #000, 0 0 30px #000", transform: `scale(${active ? 1.06 : 1})`, display: "inline-block" }}>{w.w}</span>
        );
      })}
    </div>
  );
};

// ---------- the whole reel ----------
const Seq: React.FC<{ id: SceneId; children: React.ReactNode }> = ({ id, children }) => {
  const { fps } = useVideoConfig();
  const r = sceneRange(fps, id);
  return <Sequence from={r.from} durationInFrames={r.duration} layout="none">{children}</Sequence>;
};
// scenes render in absolute time (they read absolute cues), so wrap each in a frame-offset-free container
const Abs: React.FC<{ id: SceneId; C: React.FC }> = ({ id, C }) => {
  const { fps } = useVideoConfig();
  const r = sceneRange(fps, id);
  const frame = useCurrentFrame();
  if (frame < r.from || frame >= r.from + r.duration) return null;
  const k = frame - r.from;
  const push = 1 + 0.03 * (k / r.duration);
  return (
    <AbsoluteFill style={{ transform: `scale(${push})` }}>
      <C />
      <Glitch at={r.from} dur={7} />
    </AbsoluteFill>
  );
};

export const HeistStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const act1End = sceneRange(fps, "s3").from + sceneRange(fps, "s3").duration;
  const total = totalFrames(fps);
  return (
    <AbsoluteFill style={{ background: K.bg }}>
      {frame < act1End && <Act1 />}
      <Abs id="s4" C={S4} />
      <Abs id="s5" C={S5} />
      <Abs id="s6" C={S6} />
      <Abs id="s7" C={S7} />
      <Abs id="s8" C={S8} />
      <Abs id="s9" C={SAlgos} />
      <Abs id="s10" C={S9} />
      <Abs id="s11" C={S10} />
      <Subs />
      <Grain />
      <Letterbox />
      <AbsoluteFill style={{ background: "#000", opacity: ease(frame, [total - 10, total - 1], [0, 1], EI), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
export const _keep = [Seq, useSpr];
