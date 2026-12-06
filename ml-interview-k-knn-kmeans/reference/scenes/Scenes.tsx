// ML Interview (unnumbered): data leakage. Hook: 98% in testing, failed in production → "overfitting" → REJECTED.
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
// SCENE 1 — HOOK: interviewer "98% in testing… failed in production. Why?" → "Overfitting! 😎" → REJECTED → SELECTED
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const REJ = s.cueS(1, "Rejected.");
  const ANS = s.sent(2).from;
  const top = 1 - ease(frame, [ANS - 8, ANS], [0, 1]);
  const PR = s.cueS(0, "production.");
  const CH = [
    { t: "WHAT IT IS", w: "What", c: C.cyan },
    { t: "5 SNEAKY LEAKS", w: "sneaky", c: C.red },
    { t: "HOW TO STOP IT", w: "stop", c: C.green },
    { t: "THE PERFECT ANSWER", w: "Save", c: C.yellow },
  ];
  const tp = ease(frame, [4, 24], [0, 1]);
  const shake = frame >= PR && frame < PR + 16 ? Math.sin(frame * 2.3) * 8 : 0;
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={30} solid>ML INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", inset: 0, opacity: top }}>
        <Pop x={540} y={570} at={0}>
          <Panel w={1000} h={500} color={C.cyan} style={{ gap: 16 }}>
            <Txt size={32} font="body" color={C.dim}>INTERVIEWER</Txt>
            <div style={{ display: "flex", gap: 30 }}>
              <div style={{ width: 400, padding: "18px 0", borderRadius: 22, background: alpha(C.green, 0.18), border: `4px solid ${C.green}`, textAlign: "center" }}>
                <Txt size={30} font="body" color={C.dim}>🧪 testing</Txt>
                <Txt size={84} color={C.green} glow>{Math.round(98 * tp)}%</Txt>
              </div>
              <div style={{ width: 400, padding: "18px 0", borderRadius: 22, background: alpha(C.red, 0.18), border: `4px solid ${C.red}`, textAlign: "center", opacity: ease(frame, [PR - 6, PR + 4], [0, 1]), transform: `translateX(${shake}px)` }}>
                <Txt size={30} font="body" color={C.dim}>🚀 production</Txt>
                <Txt size={66} color={C.red} glow>FAILED 💥</Txt>
              </div>
            </div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: C.text }}>“<span style={{ color: C.yellow }}>Why?</span>”</div>
          </Panel>
        </Pop>
        <Pop x={540} y={1010} at={s.sent(1).from - 4}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "26px 40px", borderRadius: 34, background: "#F8FAFC", boxShadow: "0 16px 40px rgba(0,0,0,0.5)", fontFamily: F, fontWeight: 800, fontSize: 56, color: "#0A1A3A", whiteSpace: "nowrap" }}>Overfitting! 😎</div>
            <svg style={{ position: "absolute", left: 60, top: "100%" }} width={70} height={50} viewBox="0 0 70 50"><path d="M0 0 H60 L10 50 Z" fill="#F8FAFC" /></svg>
          </div>
        </Pop>
        <Stamp at={REJ} text="REJECTED" y={1020} size={110} />
      </div>
      {frame >= ANS - 8 ? (
        <AbsoluteFill style={{ opacity: 1 - top }}>
          <Pop x={540} y={450} at={ANS}>
            <div style={{ textAlign: "center", fontFamily: F, fontWeight: 800, lineHeight: 1.05, whiteSpace: "nowrap" }}>
              <div style={{ fontSize: 50, color: C.text }}>the answer that gets you selected</div>
              <div style={{ fontSize: 120, color: C.red, textShadow: glowText(C.red, 0.6) }}>DATA LEAKAGE</div>
            </div>
          </Pop>
          <div style={{ position: "absolute", left: 60, right: 60, top: 640, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
            {CH.map((k, i) => {
              const at = s.cueS(2, k.w);
              const p = ease(frame, [at - 4, at + 4], [0, 1]);
              return (
                <div key={k.t} style={{ opacity: p, transform: `scale(${0.6 + 0.4 * p})`, height: 170, borderRadius: 26, background: alpha(k.c, 0.2), border: `4px solid ${k.c}`, boxShadow: `0 0 26px ${alpha(k.c, 0.4)}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, padding: "0 14px" }}>
                  <div style={{ flexShrink: 0, width: 60, height: 60, borderRadius: 30, background: k.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 34, color: C.ink }}>{i + 1}</div>
                  <div style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: C.text, lineHeight: 1.1 }}>{k.t}</div>
                </div>
              );
            })}
          </div>
          <Pop x={540} y={1110} at={s.cueS(2, "Save") + 4}>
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

// SCENE 2 — WHAT IT IS: info the model won't have in real life sneaks into training → the student with the answer key
export const S2: React.FC = () => {
  const s = useScene("s2");
  const K = s.cueS(1, "answer");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHAT IS DATA LEAKAGE?" c={C.cyan} t={<>the answer <span style={{ color: C.red }}>sneaks</span> into training</>} />
      </Pop>
      <Pop x={540} y={480} at={s.cueS(0, "information") - 4}>
        <Panel w={1000} h={220} color={C.cyan}>
          <Txt size={40} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 920, lineHeight: 1.3 }}>info the model <span style={{ color: C.red }}>won't have in real life</span> leaks into training, often <span style={{ color: C.yellow }}>the answer itself</span></Txt>
        </Panel>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 690, display: "flex", justifyContent: "center", alignItems: "center", gap: 26 }}>
        <Side at={K - 6}><Panel w={300} h={300} color={C.yellow} style={{ gap: 8 }}><div style={{ fontSize: 110 }}>🔑</div><Txt size={34}>answer key</Txt></Panel></Side>
        <Side at={K + 4}><Txt size={70} color={C.yellow}>→</Txt></Side>
        <Side at={K + 10}><Panel w={300} h={300} color={C.green} style={{ gap: 8 }}><div style={{ fontSize: 100 }}>🧑‍🎓</div><Txt size={60} color={C.green}>100%</Txt></Panel></Side>
      </div>
      <Pop x={540} y={1090} at={s.cueS(1, "nothing") - 4}>
        <Pill color={C.red} size={38} solid>PERFECT SCORE · NOTHING LEARNED</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// LEAK TEMPLATE: header (LEAK n + title + progress) · story diagram on sentence 1 · FIX on sentence 2
const LeakScene: React.FC<{ id: `s${number}`; n: number; icon: string; title: string; c: string; diagram: React.ReactNode; fix: React.ReactNode }> = ({ id, n, icon, title, c, diagram, fix }) => {
  const s = useScene(id);
  return (
    <AbsoluteFill>
      <Pop x={540} y={220} at={0}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ padding: "10px 24px", borderRadius: 999, background: C.red, fontFamily: F, fontWeight: 800, fontSize: 32, color: C.ink }}>LEAK {n}</div>
          <div style={{ display: "flex", gap: 8 }}>{[1, 2, 3, 4, 5].map((k) => <div key={k} style={{ width: k === n ? 40 : 16, height: 16, borderRadius: 8, background: k === n ? C.red : k < n ? alpha(C.green, 0.8) : alpha(C.text, 0.2) }} />)}</div>
        </div>
      </Pop>
      <Pop x={540} y={330} at={2}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><span style={{ fontSize: 66 }}>{icon}</span><Txt size={56} color={c} glow>{title}</Txt></div>
      </Pop>
      <Pop x={540} y={710} at={s.sent(1).from - 4}>
        <Panel w={1000} h={560} color={c} style={{ gap: 14 }}>{diagram}</Panel>
      </Pop>
      <Pop x={540} y={1120} at={s.sent(2).from - 4}>
        <div style={{ width: 1000, padding: "20px 28px", boxSizing: "border-box", borderRadius: 24, background: alpha(C.green, 0.15), border: `4px solid ${C.green}`, display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ padding: "6px 16px", borderRadius: 12, background: C.green, fontFamily: F, fontWeight: 800, fontSize: 26, color: C.ink }}>FIX</div>
          <Txt size={34} style={{ whiteSpace: "normal", width: 820, lineHeight: 1.25 }}>{fix}</Txt>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};
const Cell: React.FC<{ t: string; c?: string; bg?: string; w?: number; bold?: boolean }> = ({ t, c = C.text, bg = "rgba(10,14,40,0.6)", w = 260, bold }) => (
  <div style={{ width: w, padding: "14px 10px", borderRadius: 14, background: bg, textAlign: "center", fontFamily: bold ? F : theme.fonts.body, fontWeight: 800, fontSize: 26, color: c }}>{t}</div>
);

// LEAK 1 — the answer hidden in a feature (loan default ← "collection agency contacted")
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const A = s.cueS(1, "collection"), AF = s.cueS(1, "after");
  const hot = frame >= A - 2;
  return (
    <LeakScene id="s3" n={1} icon="🔮" title="the answer in a feature" c={C.red} fix={<>for every feature ask: <span style={{ color: C.green }}>would I know this at prediction time?</span></>}
      diagram={<>
        <Txt size={30} font="body" color={C.dim}>predict: will this loan default?</Txt>
        <div style={{ display: "flex", gap: 12 }}><Cell t="income" /><Cell t="credit score" /><Cell t="collection agency contacted" c={hot ? C.red : C.text} bg={hot ? alpha(C.red, 0.25) : undefined} w={340} /></div>
        <div style={{ display: "flex", gap: 12 }}><Cell t="Rs 40,000" bold /><Cell t="720" bold /><Cell t="YES ✅" bold c={hot ? C.red : C.text} bg={hot ? alpha(C.red, 0.25) : undefined} w={340} /></div>
        <div style={{ opacity: ease(frame, [AF - 4, AF + 6], [0, 1]) }}><Txt size={40} color={C.red}>⏰ only happens AFTER a default!</Txt></div>
      </>} />
  );
};

// LEAK 2 — preprocessing before the split (the scaler sees the test set)
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s4");
  const W = s.cueS(1, "whole"), SE = s.cueS(1, "seen");
  return (
    <LeakScene id="s4" n={2} icon="📏" title="preprocessing before the split" c={C.orange} fix={<><span style={{ color: C.green }}>split first</span>, then fit the scaler on training data only</>}
      diagram={<>
        <div style={{ display: "flex", width: 860, height: 110, borderRadius: 18, overflow: "hidden", border: `3px solid ${alpha(C.text, 0.3)}` }}>
          <div style={{ flex: 8, background: alpha(C.cyan, 0.35), display: "flex", alignItems: "center", justifyContent: "center" }}><Txt size={36}>TRAIN</Txt></div>
          <div style={{ flex: 2, background: alpha(C.red, frame >= SE - 2 ? 0.55 : 0.3), display: "flex", alignItems: "center", justifyContent: "center", boxShadow: frame >= SE - 2 ? `inset 0 0 30px ${C.red}` : undefined }}><Txt size={36}>TEST</Txt></div>
        </div>
        <div style={{ opacity: ease(frame, [W - 4, W + 6], [0, 1]), display: "flex", alignItems: "center", gap: 20 }}>
          <Txt size={60}>↑</Txt><Chip t="📏 scaler: mean & std of ALL rows" c={C.orange} size={34} />
        </div>
        <div style={{ opacity: ease(frame, [SE - 4, SE + 6], [0, 1]) }}><Txt size={38} color={C.red}>training already “saw” the test set 👀</Txt></div>
      </>} />
  );
};

// LEAK 3 — time travel (a random split mixes future months into training)
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const R = s.cueS(1, "random");
  const M = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const testIdx = [2, 5, 9];
  return (
    <LeakScene id="s5" n={3} icon="⏳" title="time travel" c={C.violet} fix={<>split by <span style={{ color: C.green }}>time</span>: train on the past, test on the future</>}
      diagram={<>
        <Txt size={30} font="body" color={C.dim}>predict next month's sales · random split</Txt>
        <div style={{ display: "flex", gap: 8 }}>
          {M.map((m, i) => {
            const isT = testIdx.includes(i);
            const p = ease(frame, [R + i * 2, R + i * 2 + 6], [0, 1]);
            const fut = !isT && i > 5;
            return <div key={i} style={{ width: 62, height: 110, borderRadius: 12, background: isT ? alpha(C.yellow, 0.4) : fut ? alpha(C.red, 0.45) : alpha(C.cyan, 0.4), border: `3px solid ${isT ? C.yellow : fut ? C.red : C.cyan}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 30, color: C.text, opacity: p }}>{m}</div>;
          })}
        </div>
        <div style={{ display: "flex", gap: 24 }}><Chip t="train" c={C.cyan} size={28} /><Chip t="test" c={C.yellow} size={28} /><Chip t="future months in train 🔮" c={C.red} size={28} /></div>
        <div style={{ opacity: ease(frame, [s.cueS(1, "peeks") - 4, s.cueS(1, "peeks") + 6], [0, 1]) }}><Txt size={38} color={C.red}>the model peeks at the future</Txt></div>
      </>} />
  );
};

// LEAK 4 — duplicates (the same customer in train and test)
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const SM = s.cueS(1, "same");
  const box = (k: string, c: string) => (
    <div style={{ width: 380, height: 300, borderRadius: 24, background: alpha(c, 0.14), border: `4px solid ${c}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
      <Txt size={36} color={c}>{k}</Txt>
      <div style={{ display: "flex", gap: 10, fontSize: 54 }}><span>👤</span><span style={{ filter: frame >= SM ? `drop-shadow(0 0 12px ${C.red})` : undefined }}>🧔</span><span>👤</span></div>
      <Txt size={26} font="body" color={frame >= SM ? C.red : C.dim}>Ravi, ID 4021</Txt>
    </div>
  );
  return (
    <LeakScene id="s6" n={4} icon="👯" title="duplicates" c={C.yellow} fix={<>remove duplicates, and <span style={{ color: C.green }}>split by customer</span>, not by row</>}
      diagram={<>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>{box("TRAIN", C.cyan)}<div style={{ width: 120, height: 6, background: C.red, opacity: ease(frame, [SM, SM + 10], [0, 1]) }} />{box("TEST", C.yellow)}</div>
        <div style={{ opacity: ease(frame, [s.cueS(1, "remembers") - 4, s.cueS(1, "remembers") + 6], [0, 1]) }}><Txt size={38} color={C.red}>the model just remembers Ravi</Txt></div>
      </>} />
  );
};

// LEAK 5 — tuning on the test set (tweak → check test → tweak… the test set leaks into your choices)
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const T = s.cueS(1, "tweaking");
  const n = Math.min(12, Math.max(0, Math.floor((frame - T) / 6)));
  return (
    <LeakScene id="s7" n={5} icon="🔁" title="tuning on the test set" c={C.cyan} fix={<>tune on a <span style={{ color: C.green }}>validation</span> set; touch the test set <span style={{ color: C.green }}>once</span>, at the end</>}
      diagram={<>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Chip t="🔧 tweak model" c={C.cyan} size={34} /><Txt size={50}>⇄</Txt><Chip t="🧪 check TEST score" c={C.red} size={34} />
        </div>
        <Txt size={90} color={C.yellow} glow>× {n}</Txt>
        <Txt size={34} font="body" color={C.dim}>test score: 81% → 84% → 89% → 93% …</Txt>
        <div style={{ opacity: ease(frame, [s.cueS(1, "leaked") - 4, s.cueS(1, "leaked") + 6], [0, 1]) }}><Txt size={38} color={C.red}>the test set leaked into your choices</Txt></div>
      </>} />
  );
};

// SCENE 8 — HOW TO CATCH IT: 3 red flags
export const S8: React.FC = () => {
  const s = useScene("s8");
  const R = [
    { i: "🤩", t: "too good to be true", d: "99% on a hard problem? suspicious", w: "good" },
    { i: "📊", t: "one giant feature", d: "suspiciously huge importance", w: "feature" },
    { i: "📉", t: "test → production drop", d: "98% in testing, poor in real life", w: "drop" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="HOW TO CATCH IT" c={C.yellow} t={<><span style={{ color: C.red }}>3</span> red flags 🚩</>} />
      </Pop>
      {R.map((r, i) => (
        <Pop key={r.t} x={540} y={470 + i * 210} at={s.cueS(1, r.w) - 4}>
          <div style={{ width: 1000, height: 180, boxSizing: "border-box", borderRadius: 26, background: alpha(C.red, 0.12), border: `4px solid ${C.red}`, display: "flex", alignItems: "center", gap: 24, padding: "0 28px" }}>
            <div style={{ fontSize: 70 }}>{r.i}</div>
            <div><Txt size={44}>{r.t}</Txt><Txt size={28} font="body" color={C.dim}>{r.d}</Txt></div>
            <div style={{ marginLeft: "auto", fontSize: 54 }}>🚩</div>
          </div>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

// SCENE 9 — THE PERFECT ANSWER (save)
export const S9: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s9");
  const R = [
    { k: "WHY", t: "test → production drop often = data leakage", c: C.red, w: "drop" },
    { k: "CHECK", t: "target leakage · preprocessing before split · time · duplicates", c: C.yellow, w: "check" },
    { k: "PREVENT", t: "pipelines · time-based splits · test set touched once", c: C.green, w: "prevent" },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54} color={C.yellow} glow>IN THE INTERVIEW, SAY THIS</Txt>
      </Pop>
      <Pop x={540} y={640} at={s.sent(0).from + 8}>
        <Panel w={1000} h={540} color={C.cyan} style={{ gap: 6 }}>
          {R.map((r, i) => {
            const p = ease(frame, [s.cueS(1, r.w) - 2, s.cueS(1, r.w) + 8], [0, 1]);
            return (
              <div key={r.k} style={{ width: 920, display: "flex", alignItems: "center", gap: 22, padding: "22px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 210, padding: "10px 0", textAlign: "center", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 30, color: C.ink }}>{r.k}</div>
                <Txt size={34} font="body" style={{ whiteSpace: "normal", width: 690, lineHeight: 1.25 }}>{r.t}</Txt>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1030} at={s.cueS(2, "selected.") - 4}>
        <Pill color={C.green} size={36} solid>THE ANSWER THAT GETS YOU SELECTED ✓</Pill>
      </Pop>
      <Pop x={540} y={1130} at={s.cueS(2, "Save") - 4}>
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
        chips={[{ l: "split first", c: C.green }, { l: "split by time", c: C.violet }]} />
    </AbsoluteFill>
  );
};
