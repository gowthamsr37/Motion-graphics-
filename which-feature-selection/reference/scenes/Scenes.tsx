// ML Interview (unnumbered): MAE vs MSE. Hook: "MSE, always better" → REJECTED. Same MAE, different MSE twist.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bookmark } from "../components/Guide";
import { Cta } from "../components/Cta";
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
const Chip: React.FC<{ t: string; c: string; size?: number }> = ({ t, c, size = 38 }) => (
  <div style={{ padding: "12px 24px", borderRadius: 16, background: alpha(c, 0.2), border: `4px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap" }}>{t}</div>
);


const Side: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Pop x={0} y={0} at={at} anchor="left" style={{ position: "relative", transform: "none" }}>{children}</Pop>
);
const AC = C.cyan; // MAE
const SC = C.orange; // MSE
const RC = C.violet; // RMSE

// a small table: header + rows, each row fades in at its own frame
const Table: React.FC<{ cols: string[]; rows: (string | React.ReactNode)[][]; at: number[]; w: number[]; c: string; hl?: number; size?: number }> = ({ cols, rows, at, w, c, hl = -1, size = 40 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", gap: 8 }}>
        {cols.map((h, j) => <div key={j} style={{ width: w[j], padding: "10px 0", textAlign: "center", borderRadius: 12, background: alpha(c, 0.25), fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, color: C.text, letterSpacing: "0.04em" }}>{h}</div>)}
      </div>
      {rows.map((r, i) => {
        const p = ease(frame, [at[i] - 2, at[i] + 8], [0, 1]);
        return (
          <div key={i} style={{ display: "flex", gap: 8, opacity: p, transform: `translateX(${(1 - p) * -30}px)` }}>
            {r.map((v, j) => <div key={j} style={{ width: w[j], padding: "10px 0", textAlign: "center", borderRadius: 12, background: j === hl ? alpha(c, 0.18) : "rgba(255,255,255,0.05)", border: j === hl ? `3px solid ${c}` : "3px solid transparent", fontFamily: F, fontWeight: 800, fontSize: size, color: j === hl ? C.text : C.dim }}>{v}</div>)}
          </div>
        );
      })}
    </div>
  );
};
const Big: React.FC<{ children: React.ReactNode; c: string; size?: number }> = ({ children, c, size = 64 }) => (
  <div style={{ padding: "18px 40px", borderRadius: 24, background: alpha(c, 0.18), border: `5px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap", boxShadow: `0 0 40px ${alpha(c, 0.35)}` }}>{children}</div>
);
// formula written as text: NAME = Σ top / n
const Frac: React.FC<{ lhs: string; top: React.ReactNode; c: string }> = ({ lhs, top, c }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 22, fontFamily: F, fontWeight: 800, color: C.text }}>
    <div style={{ fontSize: 60, color: c, textShadow: glowText(c, 0.4) }}>{lhs} =</div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontSize: 50, padding: "0 16px 8px" }}>{top}</div>
      <div style={{ alignSelf: "stretch", height: 6, borderRadius: 3, background: C.text }} />
      <div style={{ fontSize: 46, padding: "8px 16px 0" }}>n</div>
    </div>
  </div>
);
const HOUSES = [["50", "54", "+4"], ["60", "56", "−4"], ["70", "74", "+4"], ["80", "76", "−4"]];

// SCENE 1 — HOOK
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={-30}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={560} at={-30}>
          <Panel w={1000} h={460} color={C.cyan} style={{ gap: 18 }}>
            <Txt size={32} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
              <div style={{ padding: "14px 40px", borderRadius: 22, background: alpha(AC, 0.2), border: `4px solid ${AC}` }}><Txt size={80} color={AC}>MAE</Txt></div>
              <Txt size={60} color={C.dim}>or</Txt>
              <div style={{ padding: "14px 40px", borderRadius: 22, background: alpha(SC, 0.2), border: `4px solid ${SC}` }}><Txt size={80} color={SC}>MSE</Txt></div>
            </div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 54, color: C.text }}>“Which one would <span style={{ color: C.yellow }}>you</span> use?”</div>
          </Panel>
        </Pop>
        <Pop x={540} y={1010} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 50, color: "#0A1A3A", whiteSpace: "nowrap" }}>MSE. It's always<br />better 😎</div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1020} size={110} />
      </div>
      {frame >= ANS - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={430} at={ANS}>
            <Txt size={52}>how much do you hate <span style={{ color: C.red }}>BIG mistakes?</span></Txt>
          </Pop>
          <div style={{ position: "absolute", left: 0, right: 0, top: 540, display: "flex", justifyContent: "center", gap: 26 }}>
            <Side at={ANS + 8}><Panel w={480} h={420} color={AC} style={{ gap: 12 }}><Txt size={70} color={AC}>MAE</Txt><div style={{ fontSize: 76 }}>⚖️</div><Txt size={38}>every error</Txt><Txt size={38}>counts <span style={{ color: AC }}>the same</span></Txt></Panel></Side>
            <Side at={ANS + 18}><Panel w={480} h={420} color={SC} style={{ gap: 12 }}><Txt size={70} color={SC}>MSE</Txt><div style={{ fontSize: 76 }}>🔨</div><Txt size={38}>big errors</Txt><Txt size={38}>punished <span style={{ color: SC }}>hard</span></Txt></Panel></Side>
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

// SCENE 2 — MAE on 4 houses, each off by 4 lakh
export const S2: React.FC = () => {
  const s = useScene("s2");
  const R = s.sent(1).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="MAE · MEAN ABSOLUTE ERROR" c={AC} t={<>4 houses, prices in <span style={{ color: C.yellow }}>Rs lakh</span> 🏠</>} />
      </Pop>
      <Pop x={540} y={560} at={4}>
        <Table cols={["ACTUAL", "PREDICTED", "ERROR", "|ERROR|"]} w={[230, 230, 210, 210]} c={AC} hl={3}
          rows={HOUSES.map(([a, p, e]) => [a, p, e, "4"])} at={[R, R + 6, R + 12, R + 18].map((f, i) => (i < 4 ? f : f))} />
      </Pop>
      <Pop x={540} y={850} at={s.sent(2).from - 4}>
        <Frac lhs="MAE" top={<>Σ <span style={{ color: AC }}>|error|</span></>} c={AC} />
      </Pop>
      <Pop x={540} y={1050} at={s.sent(3).from - 4}>
        <Big c={AC}>MAE = 16 / 4 = <span style={{ color: AC }}>4 lakh</span></Big>
      </Pop>
      <Pop x={540} y={1165} at={s.cueS(3, "plain") - 4}>
        <Txt size={38} font="body">on average, you're off by <span style={{ color: C.yellow }}>4 lakh</span></Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — MSE = 16 (lakh²?!) → RMSE = 4 lakh
export const S3: React.FC = () => {
  const s = useScene("s3");
  const R = s.sent(1).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="MSE · MEAN SQUARED ERROR" c={SC} t={<><span style={{ color: SC }}>square</span> first, then average</>} />
      </Pop>
      <Pop x={540} y={470} at={s.sent(0).from + 6}>
        <Frac lhs="MSE" top={<>Σ <span style={{ color: SC }}>error²</span></>} c={SC} />
      </Pop>
      <Pop x={540} y={760} at={R - 4}>
        <Table cols={["ERROR", "ERROR²"]} w={[300, 300]} c={SC} hl={1} size={38} rows={HOUSES.map(([, , e]) => [e, "16"])} at={[R, R + 6, R + 12, R + 18]} />
      </Pop>
      <Pop x={540} y={1040} at={s.cueS(1, "MSE") - 4}>
        <Big c={SC}>MSE = 64 / 4 = <span style={{ color: SC }}>16</span> <span style={{ fontSize: 44, color: C.red }}>lakh² 🤯</span></Big>
      </Pop>
      <Pop x={540} y={1190} at={s.sent(3).from - 4}>
        <Big c={RC} size={56}>RMSE = √16 = <span style={{ color: RC }}>4 lakh</span> ✓</Big>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — THE TWIST: model A vs model B, same MAE, MSE 4× bigger
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s4");
  const A = s.sent(0).from, M1 = s.sent(1).from, M2 = s.sent(2).from;
  const col = (name: string, c: string, errs: string[], sq: string[], mse: string, at: number, hot?: boolean) => (
    <Panel w={480} h={720} color={c} style={{ gap: 14, justifyContent: "flex-start", paddingTop: 30 }}>
      <Txt size={48} color={c}>{name}</Txt>
      <Table cols={["ERR", "ERR²"]} w={[190, 190]} c={c} hl={1} size={36} rows={errs.map((e, i) => [e, sq[i]])} at={[at, at + 5, at + 10, at + 15]} />
      <div style={{ opacity: ease(frame, [M1 - 2, M1 + 8], [0, 1]) }}><Txt size={44}>MAE = <span style={{ color: AC }}>4</span></Txt></div>
      <div style={{ opacity: ease(frame, [M2 - 2, M2 + 8], [0, 1]), transform: `scale(${hot ? 1 + 0.15 * ease(frame, [M2 + 4, M2 + 14], [0, 1]) : 1})` }}><Txt size={44}>MSE = <span style={{ color: hot ? C.red : SC }}>{mse}</span></Txt></div>
    </Panel>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE TWIST" c={C.red} t={<>same <span style={{ color: AC }}>MAE</span>, different <span style={{ color: SC }}>MSE</span></>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 370, display: "flex", justifyContent: "center", gap: 26 }}>
        <Side at={4}>{col("MODEL A", C.cyan, ["4", "4", "4", "4"], ["16", "16", "16", "16"], "16", 6)}</Side>
        <Side at={A}>{col("MODEL B", C.violet, ["0", "0", "0", "16"], ["0", "0", "0", "256"], "64", A + 6, true)}</Side>
      </div>
      <Stamp at={s.cueS(2, "bigger!") - 4} text="4× BIGGER" y={1110} c={C.red} size={80} />
    </AbsoluteFill>
  );
};

// SCENE 5 — WHY: squaring blows up big errors
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const a = s.cueS(1, "2"), b = s.cueS(1, "10");
  const bar = (label: string, v: number, at: number, c: string, max: number) => {
    const p = ease(frame, [at, at + 18], [0, 1]);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: ease(frame, [at - 6, at], [0, 1]) }}>
        <div style={{ width: 200, textAlign: "right" }}><Txt size={36} font="body" color={C.dim}>{label}</Txt></div>
        <div style={{ width: (560 * v * p) / max, minWidth: 8, height: 70, borderRadius: 12, background: c, boxShadow: `0 0 30px ${alpha(c, 0.5)}` }} />
        <Txt size={46}>{Math.round(v * p)}</Txt>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="WHY?" c={SC} t={<>squaring makes big mistakes <span style={{ color: C.red }}>huge</span></>} />
      </Pop>
      <Pop x={540} y={680} at={4}>
        <Panel w={1000} h={560} color={SC} style={{ gap: 28, alignItems: "flex-start", paddingLeft: 30 }}>
          {bar("error 2", 2, a - 6, AC, 100)}
          {bar("squared", 4, a + 8, SC, 100)}
          {bar("error 10", 10, b - 6, AC, 100)}
          {bar("squared", 100, b + 8, C.red, 100)}
        </Panel>
      </Pop>
      <Pop x={540} y={1060} at={s.sent(2).from - 4}>
        <div style={{ display: "flex", gap: 20 }}><Chip t="MSE: hates big mistakes" c={SC} size={34} /><Chip t="MAE: every lakh equal" c={AC} size={34} /></div>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENES 6 & 7 — WHEN TO USE: three example cards
const Uses: React.FC<{ id: "s6" | "s7"; tag: string; c: string; title: React.ReactNode; items: { e: string; t: string; w: [number, string] }[]; foot?: React.ReactNode; footAt?: number }> = ({ id, tag, c, title, items }) => {
  const s = useScene(id);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag={tag} c={c} t={title} />
      </Pop>
      <div style={{ position: "absolute", left: 40, right: 40, top: 400, display: "flex", flexDirection: "column", gap: 40 }}>
        {items.map((it, i) => (
          <Side key={i} at={s.cueS(it.w[0], it.w[1]) - 4}>
            <div style={{ display: "flex", alignItems: "center", gap: 30, padding: "40px 34px", borderRadius: 26, background: alpha(c, 0.12), border: `4px solid ${alpha(c, 0.8)}`, width: 1000, boxSizing: "border-box" }}>
              <div style={{ fontSize: 90 }}>{it.e}</div>
              <Txt size={44} style={{ whiteSpace: "normal" }}>{it.t}</Txt>
            </div>
          </Side>
        ))}
      </div>
    </AbsoluteFill>
  );
};
export const S6: React.FC = () => (
  <Uses id="s6" tag="WHEN TO USE MAE" c={AC} title={<>outliers you <span style={{ color: AC }}>don't</span> want to dominate</>}
    items={[{ e: "🏰", t: "a few crazy mansions in house data", w: [1, "mansions"] }, { e: "🪔", t: "festival spikes in daily sales", w: [1, "festival"] }, { e: "👔", t: "easy to explain to your manager", w: [2, "explain"] }]} />
);
export const S7: React.FC = () => (
  <Uses id="s7" tag="WHEN TO USE MSE" c={SC} title={<>one big mistake is <span style={{ color: C.red }}>dangerous</span></>}
    items={[{ e: "💊", t: "medicine dose", w: [1, "medicine"] }, { e: "🌉", t: "load on a bridge", w: [1, "bridge."] }, { e: "📏", t: "report RMSE: real units", w: [2, "RMSE,"] }]} />
);

// SCENE 8 — THE PERFECT ANSWER
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const R = [
    { k: "MAE", t: "average size of the errors · robust to outliers", c: AC, w: "MAE" },
    { k: "MSE", t: "squares errors · punishes big mistakes heavily", c: SC, w: "MSE" },
    { k: "CHOOSE", t: "based on how costly big errors are", c: C.green, w: "choose" },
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
                <div style={{ width: 210, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>{r.k}</div>
                <Txt size={36} font="body" style={{ whiteSpace: "normal", width: 690, lineHeight: 1.25 }}>{r.t}</Txt>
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
        chips={[{ l: "MAE: all errors equal", c: AC }, { l: "MSE: big errors hurt", c: SC }]} />
    </AbsoluteFill>
  );
};
