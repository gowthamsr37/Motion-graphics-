// ML Interview (unnumbered): why is Naive Bayes called "naive"? Hook: "because it is simple" → REJECTED → independence assumption.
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

const SP = C.red; // spam
const HM = C.green; // not spam
const WORDS = [{ w: "FREE", c: C.yellow }, { w: "WINNER", c: C.orange }, { w: "LOTTERY", c: C.violet }];
const Word: React.FC<{ w: string; c: string; size?: number }> = ({ w, c, size = 46 }) => (
  <div style={{ padding: "16px 30px", borderRadius: 999, background: alpha(c, 0.2), border: `4px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap", boxShadow: `0 0 24px ${alpha(c, 0.35)}` }}>{w}</div>
);
// the three words on one row, with walls or links between them
const WordRow: React.FC<{ at: number; mode: "wall" | "link"; modeAt: number }> = ({ at, mode, modeAt }) => {
  const frame = useCurrentFrame();
  const m = ease(frame, [modeAt, modeAt + 12], [0, 1]);
  const pos = [190, 540, 890];
  return (
    <div style={{ position: "relative", width: 1080, height: 300 }}>
      {mode === "link" && (
        <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={300}>
          <path d={`M${pos[0]} 150 Q ${(pos[0] + pos[1]) / 2} ${150 - 120 * m} ${pos[1]} 150`} stroke={C.cyan} strokeWidth={8} fill="none" strokeDasharray="14 10" opacity={m} />
          <path d={`M${pos[1]} 150 Q ${(pos[1] + pos[2]) / 2} ${150 + 120 * m} ${pos[2]} 150`} stroke={C.cyan} strokeWidth={8} fill="none" strokeDasharray="14 10" opacity={m} />
          <path d={`M${pos[0]} 150 Q 540 ${150 + 190 * m} ${pos[2]} 150`} stroke={alpha(C.cyan, 0.6)} strokeWidth={5} fill="none" strokeDasharray="8 10" opacity={m} />
        </svg>
      )}
      {WORDS.map((x, i) => {
        const p = ease(frame, [at + i * 6, at + i * 6 + 8], [0, 1]);
        return <div key={x.w} style={{ position: "absolute", left: pos[i], top: 150, transform: `translate(-50%, -50%) scale(${p})` }}><Word w={x.w} c={x.c} /></div>;
      })}
      {mode === "wall" && [365, 715].map((x, i) => (
        <div key={i} style={{ position: "absolute", left: x, top: 150, transform: `translate(-50%, -50%) scaleY(${m})`, width: 16, height: 220, borderRadius: 8, background: `repeating-linear-gradient(0deg, ${C.red} 0 26px, ${alpha(C.red, 0.5)} 26px 30px)`, boxShadow: `0 0 20px ${alpha(C.red, 0.6)}` }} />
      ))}
    </div>
  );
};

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
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: C.text, textAlign: "center", lineHeight: 1.15 }}>“Why is Naive Bayes<br />called <span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>NAIVE</span>?”</div>
          </Panel>
        </Pop>
        <Pop x={540} y={1010} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 50, color: "#0A1A3A", whiteSpace: "nowrap" }}>Because it's a<br />simple model 😎</div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1020} size={110} />
      </div>
      {frame >= ANS - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={420} at={ANS}>
            <Txt size={54}>naive because of <span style={{ color: C.yellow }}>ONE bold assumption</span></Txt>
          </Pop>
          <Pop x={540} y={700} at={ANS + 8}>
            <Panel w={1000} h={420} color={C.yellow} style={{ gap: 10 }}>
              <WordRow at={ANS + 8} mode="wall" modeAt={ANS + 26} />
              <Txt size={44}>every feature is <span style={{ color: C.yellow }}>INDEPENDENT</span></Txt>
            </Panel>
          </Pop>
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

// SCENE 2 — WHAT IT DOES: reads an email → spam or not spam
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const hl = (w: string, c: string, tok: string) => { const p = ease(frame, [s.cueS(2, tok) - 3, s.cueS(2, tok) + 5], [0, 1]); return <span style={{ padding: "0 8px", borderRadius: 10, background: alpha(c, 0.75 * p), color: "#0A1A3A", boxShadow: p > 0.5 ? `0 0 0 3px ${c}` : undefined }}>{w}</span>; };
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="WHAT IT DOES" c={C.cyan} t={<>a <span style={{ color: C.cyan }}>classifier</span> for emails 📧</>} />
      </Pop>
      <Pop x={540} y={560} at={s.sent(1).from - 4}>
        <div style={{ width: 900, padding: "34px 40px", borderRadius: 28, background: "#F8FAFC", boxShadow: "0 16px 50px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, color: "#0A1A3A" }}>
          <div style={{ fontSize: 28, color: "#64748B", marginBottom: 12 }}>From: lucky-draw@offer.biz</div>
          <div style={{ fontSize: 50, lineHeight: 1.4 }}>🎉 {hl("FREE", C.yellow, "free,")} ticket! You are the {hl("WINNER", C.orange, "winner,")} of our {hl("LOTTERY", C.violet, "lottery.")}!</div>
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, display: "flex", justifyContent: "center", gap: 40 }}>
        <Side at={s.cueS(1, "spam,") - 4}><Chip t="🚫 SPAM" c={SP} size={50} /></Side>
        <Side at={s.cueS(1, "not") - 4}><Chip t="✅ NOT SPAM" c={HM} size={50} /></Side>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 3 — THE NAIVE PART: words independent given the class (walls)
export const S3: React.FC = () => {
  const s = useScene("s3");
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE NAIVE PART" c={C.yellow} t={<>every word is <span style={{ color: C.yellow }}>independent</span></>} />
      </Pop>
      <Pop x={540} y={600} at={4}>
        <WordRow at={6} mode="wall" modeAt={s.cueS(1, "independent") - 4} />
      </Pop>
      <Pop x={540} y={850} at={s.cueS(1, "class.") - 4}>
        <Pill color={C.yellow} size={34} solid>…ONCE YOU KNOW THE CLASS (SPAM / NOT SPAM)</Pill>
      </Pop>
      <Pop x={540} y={1010} at={s.sent(2).from - 4}>
        <Txt size={44} style={{ textAlign: "center" }}><span style={{ color: C.yellow }}>FREE</span> and <span style={{ color: C.orange }}>WINNER</span>:<br />nothing to do with each other? 🤨</Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — REAL LIFE: words come in packs → NAIVE!
export const S4: React.FC = () => {
  const s = useScene("s4");
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="REAL LIFE" c={C.cyan} t={<>words come in <span style={{ color: C.cyan }}>packs</span> 🔗</>} />
      </Pop>
      <Pop x={540} y={620} at={4}>
        <WordRow at={0} mode="link" modeAt={s.sent(1).from - 2} />
      </Pop>
      <Pop x={540} y={900} at={s.sent(1).from + 6}>
        <Txt size={44}><span style={{ color: C.yellow }}>FREE</span> + <span style={{ color: C.orange }}>WINNER</span> usually show up <span style={{ color: C.cyan }}>together</span></Txt>
      </Pop>
      <Stamp at={s.cueS(2, "naive.") - 4} text="NAIVE!" y={1080} c={C.yellow} size={100} />
    </AbsoluteFill>
  );
};

// SCENE 5 — EASY MATHS: multiply the word chances, bigger wins
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const A = s.cueS(1, "spam,"), B = s.cueS(1, "not"), W = s.sent(2).from;
  const col = (t: string, c: string, v: string[], res: string, at: number, win: boolean) => (
    <Panel w={480} h={640} color={c} style={{ gap: 16 }}>
      <Txt size={46} color={c}>{t}</Txt>
      {WORDS.map((x, i) => {
        const p = ease(frame, [at + i * 8, at + i * 8 + 8], [0, 1]);
        return <div key={x.w} style={{ opacity: p, display: "flex", alignItems: "center", gap: 14 }}><Txt size={30} font="body" color={x.c}>P({x.w.toLowerCase()})</Txt><Txt size={44}>{v[i]}</Txt>{i < 2 && <Txt size={40} color={C.dim}>×</Txt>}</div>;
      })}
      <div style={{ width: 380, height: 4, background: alpha(C.text, 0.3), opacity: ease(frame, [at + 24, at + 30], [0, 1]) }} />
      <div style={{ opacity: ease(frame, [at + 28, at + 36], [0, 1]), transform: `scale(${win ? 1 + 0.12 * ease(frame, [W, W + 10], [0, 1]) : 1})` }}><Txt size={60} color={win ? C.green : C.dim}>{res}{win && frame > W ? " 🏆" : ""}</Txt></div>
    </Panel>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="WHY IT'S USEFUL" c={C.green} t={<>just <span style={{ color: C.green }}>multiply</span> the chances ✖️</>} />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 26 }}>
        <Side at={A - 4}>{col("SPAM", SP, ["0.8", "0.6", "0.7"], "0.34", A, true)}</Side>
        <Side at={B - 4}>{col("NOT SPAM", HM, ["0.1", "0.05", "0.02"], "0.0001", B, false)}</Side>
      </div>
      <Pop x={540} y={1110} at={W - 4}>
        <Pill color={C.green} size={34} solid>BIGGER NUMBER WINS → SPAM ✓</Pill>
      </Pop>
      <Pop x={540} y={1200} at={W + 10}>
        <Txt size={26} font="body" color={C.dim}>(each side is also × how common the class is)</Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 6 — STILL WORKS: right winner, fast, little data, text
export const S6: React.FC = () => {
  const s = useScene("s6");
  const items = [{ e: "⚡", t: "fast", w: "fast," }, { e: "📉", t: "needs little data", w: "little" }, { e: "✉️", t: "great for text", w: "text." }];
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE SURPRISE" c={C.green} t={<>it still works <span style={{ color: C.green }}>really well</span> 🤯</>} />
      </Pop>
      <Pop x={540} y={480} at={s.sent(1).from - 4}>
        <Panel w={1000} h={200} color={C.green} style={{ gap: 6 }}>
          <Txt size={40}>needs the <span style={{ color: C.green }}>right winner</span> 🏆</Txt>
          <Txt size={32} font="body" color={C.dim}>not perfect probabilities</Txt>
        </Panel>
      </Pop>
      <div style={{ position: "absolute", left: 40, right: 40, top: 640, display: "flex", flexDirection: "column", gap: 26 }}>
        {items.map((it) => (
          <Side key={it.t} at={s.cueS(2, it.w) - 4}>
            <div style={{ display: "flex", alignItems: "center", gap: 30, padding: "26px 34px", borderRadius: 26, background: alpha(C.cyan, 0.12), border: `4px solid ${alpha(C.cyan, 0.8)}`, width: 1000, boxSizing: "border-box" }}>
              <div style={{ fontSize: 76 }}>{it.e}</div>
              <Txt size={48}>{it.t}</Txt>
            </div>
          </Side>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// SCENE 7 — ANALOGY: the naive doctor
export const S7: React.FC = () => {
  const s = useScene("s7");
  const sy = [{ e: "🤒", t: "fever", w: "fever," }, { e: "😷", t: "cough", w: "cough," }, { e: "😴", t: "tired", w: "tiredness," }];
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE ANALOGY" c={C.yellow} t={<>the <span style={{ color: C.yellow }}>naive doctor</span> 🩺</>} />
      </Pop>
      <Pop x={540} y={480} at={2}><div style={{ fontSize: 150 }}>👨‍⚕️</div></Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", gap: 30 }}>
        {sy.map((x) => (
          <Side key={x.t} at={s.cueS(0, x.w) - 4}>
            <Panel w={290} h={260} color={C.orange} style={{ gap: 8 }}><div style={{ fontSize: 90 }}>{x.e}</div><Txt size={40}>{x.t}</Txt></Panel>
          </Side>
        ))}
      </div>
      <Pop x={540} y={980} at={s.cueS(0, "unrelated.") - 4}>
        <Txt size={40} color={C.dim}>checked as if <span style={{ color: C.orange }}>unrelated</span></Txt>
      </Pop>
      <Pop x={540} y={1090} at={s.sent(1).from + 10}>
        <Pill color={C.green} size={36} solid>A BIT NAIVE, BUT USUALLY RIGHT ✓</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 8 — THE PERFECT ANSWER
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const R = [
    { k: "NAIVE", t: "assumes all features are independent, given the class", c: C.yellow, w: "naive" },
    { k: "REALITY", t: "rarely true, but makes it fast + simple", c: C.cyan, w: "rarely" },
    { k: "RESULT", t: "still classifies well, especially text (spam)", c: C.green, w: "classifies" },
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
                <div style={{ width: 230, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>{r.k}</div>
                <Txt size={36} font="body" style={{ whiteSpace: "normal", width: 670, lineHeight: 1.25 }}>{r.t}</Txt>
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
  return (
    <AbsoluteFill>
      <Cta FOL={s.sent(0).from} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
        chips={[{ l: "naive = independent features", c: C.yellow }, { l: "still great for spam", c: C.green }]} />
    </AbsoluteFill>
  );
};
