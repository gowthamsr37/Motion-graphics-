// ML Interview Question #1 — What is random in random forest?
// S1 hook · S2 what a forest is (and why identical trees fail) · S3 random rows (bootstrapping) · S4 out-of-bag bonus ·
// S5 random features per split (√p) · S6 the jar-of-sweets analogy · S7 the perfect interview answer (save) · S8 quiz + end card.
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
const ROWC = [C.cyan, C.orange, C.green, C.violet, C.yellow, C.red, "#60A5FA", "#F472B6"];

export const TreeIcon: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = C.green }) => (
  <svg width={100 * s} height={110 * s} viewBox="-50 -50 100 110">
    <rect x={-6} y={20} width={12} height={34} rx={3} fill="#8B5A2B" />
    <polygon points="0,-46 40,0 18,0 46,30 -46,30 -18,0 -40,0" fill={c} />
  </svg>
);

const Stamp: React.FC<{ at: number; text: string; y: number; c?: string; size?: number }> = ({ at, text, y, c = C.red, size = 90 }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at - 3, at + 4], [0, 1]);
  if (frame < at - 3) return null;
  return <div style={{ position: "absolute", left: 540, top: y, transform: `translate(-50%, -50%) rotate(-7deg) scale(${2 - p})`, opacity: p, padding: "10px 36px", border: `8px solid ${c}`, borderRadius: 18, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: size, color: c, background: "rgba(10,14,40,0.85)", textShadow: glowText(c, 0.5), whiteSpace: "nowrap" }}>{text}</div>;
};

const RowChip: React.FC<{ n: number; dup?: boolean; dim?: boolean; size?: number }> = ({ n, dup, dim, size = 56 }) => (
  <div style={{ width: size, height: size, borderRadius: 12, background: dim ? "rgba(255,255,255,0.05)" : alpha(ROWC[n - 1], 0.3), border: `3px solid ${dup ? C.yellow : dim ? alpha(C.text, 0.2) : ROWC[n - 1]}`, boxShadow: dup ? `0 0 14px ${C.yellow}` : undefined, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: size * 0.5, color: dim ? alpha(C.text, 0.3) : C.text }}>{n}</div>
);

// SCENE 1 — HOOK
export const S1: React.FC = () => {
  const s = useScene("s1");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={32} solid>ML INTERVIEW QUESTION #1</Pill>
      </Pop>
      <Pop x={540} y={430} at={0}>
        <div style={{ textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 96, lineHeight: 1.04, color: C.text, whiteSpace: "nowrap" }}>
          What is <span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.6) }}>RANDOM</span><br />in Random Forest?
        </div>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 590, display: "flex", justifyContent: "center", gap: 16 }}>
        {[0, 1, 2, 3, 4].map((i) => <Pop key={i} x={0} y={0} at={3 + i * 3} anchor="left" style={{ position: "relative", transform: "none" }}><TreeIcon s={1.2} /></Pop>)}
      </div>
      <Pop x={540} y={860} at={s.cueS(1, "trees") - 6}>
        <Panel w={820} h={130} color={C.dim}>
          <Txt size={46} font="body">most say: “the trees are random”</Txt>
        </Panel>
      </Pop>
      <Stamp at={s.cueS(1, "Wrong.")} text="WRONG" y={880} />
      <Pop x={540} y={1060} at={s.cueS(2, "2") - 4}>
        <Pill color={C.yellow} size={44} solid>EXACTLY 2 RANDOM THINGS</Pill>
      </Pop>
      <Pop x={540} y={1170} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS · most miss #2
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — WHAT A FOREST IS: 5 trees vote, majority wins; identical trees → the same mistake → make them different
export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s2");
  const SAME = s.cueS(1, "same");
  const same = frame >= SAME - 2;
  const votes = ["YES", "YES", "NO", "YES", "NO"];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={54}>random forest = <span style={{ color: C.green }}>many trees voting</span></Txt>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", gap: 30 }}>
        {votes.map((v, i) => {
          const vo = ease(frame, [s.cueS(0, "vote,") + i * 3, s.cueS(0, "vote,") + i * 3 + 6], [0, 1]);
          const lab = same ? "NO" : v;
          const col = same ? C.red : v === "YES" ? C.green : C.orange;
          return (
            <Pop key={i} x={0} y={0} at={s.sent(0).from + i * 4} anchor="left" style={{ position: "relative", transform: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <TreeIcon s={1.5} c={same ? "#6B7280" : C.green} />
              <div style={{ opacity: vo, padding: "8px 18px", borderRadius: 14, background: alpha(col, 0.22), border: `3px solid ${col}`, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 30, color: C.text }}>{lab}{same ? " ✗" : ""}</div>
            </Pop>
          );
        })}
      </div>
      <Pop x={540} y={760} at={s.cueS(0, "majority") - 4} out={SAME - 8}>
        <Pill color={C.green} size={40} solid>MAJORITY WINS: YES</Pill>
      </Pop>
      <Pop x={540} y={760} at={SAME - 2}>
        <Panel w={960} h={170} color={C.red}>
          <Txt size={40}>same data → <span style={{ color: C.red }}>the same mistake</span> → voting can't help</Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={960} at={s.cueS(2, "different,") - 4}>
        <Pill color={C.yellow} size={42} solid>SO: MAKE THE TREES DIFFERENT</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — RANDOM #1: ROWS. The 8-row dataset; 3 trees each draw 8 rows with replacement; duplicates glow, missing rows dim.
const BAGS = [[1, 3, 3, 5, 6, 6, 7, 8], [1, 2, 2, 4, 4, 5, 7, 7], [2, 3, 4, 5, 5, 6, 8, 8]];
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const STARTS = [s.cueS(1, "pick"), s.cueS(2, "different"), s.cueS(2, "another")];
  const DUP = s.cueS(2, "twice,");
  const MISS = s.cueS(2, "all.");
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Pill color={C.cyan} size={36} solid>RANDOM THING #1: ROWS</Pill>
      </Pop>
      <Pop x={540} y={350} at={s.sent(1).from - 6}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Txt size={30} font="body" color={C.dim} style={{ marginRight: 10 }}>DATA</Txt>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <RowChip key={n} n={n} />)}
        </div>
      </Pop>
      {BAGS.map((bag, b) => {
        const missing = [1, 2, 3, 4, 5, 6, 7, 8].filter((n) => !bag.includes(n));
        return (
          <Pop key={b} x={540} y={540 + b * 200} at={STARTS[b] - 6}>
            <Panel w={1000} h={170} color={C.green} style={{ flexDirection: "row", gap: 16, justifyContent: "flex-start", padding: "0 24px" }}>
              <TreeIcon s={0.9} />
              <div style={{ display: "flex", gap: 8 }}>
                {bag.map((n, i) => {
                  const p = ease(frame, [STARTS[b] + i * 4, STARTS[b] + i * 4 + 5], [0, 1]);
                  const dup = frame >= Math.max(DUP - 2, STARTS[b] + 34) && bag.filter((x) => x === n).length > 1;
                  return <div key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * -20}px)` }}><RowChip n={n} dup={dup} size={60} /></div>;
                })}
              </div>
              <div style={{ opacity: ease(frame, [Math.max(MISS - 4, STARTS[b] + 34), Math.max(MISS + 4, STARTS[b] + 42)], [0, 1]), display: "flex", alignItems: "center", gap: 6 }}>
                <Txt size={22} font="body" color={C.dim}>never saw</Txt>
                {missing.map((n) => <RowChip key={n} n={n} dim size={40} />)}
              </div>
            </Panel>
          </Pop>
        );
      })}
      <Pop x={540} y={425} at={s.cueS(1, "back,") - 4} out={STARTS[1] - 10}>
        <Pill color={C.yellow} size={28}>↩ put it back: it can be picked again</Pill>
      </Pop>
      <Pop x={540} y={1150} at={s.cueS(3, "bootstrapping.") - 4}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 26px", borderRadius: 999, background: alpha(C.cyan, 0.16), border: `3px solid ${C.cyan}` }}>
          <span style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, letterSpacing: "0.16em", color: C.dim }}>THE TERM</span>
          <span style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 38, color: C.text, whiteSpace: "nowrap" }}>BOOTSTRAPPING{frame >= s.cueS(3, "bagging.") - 4 ? " → BAGGING" : ""}</span>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 4 — OUT-OF-BAG: tree 1 never saw rows 2 and 4 → they become its test set
export const S4: React.FC = () => {
  const s = useScene("s4");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Pill color={C.yellow} size={34}>BONUS POINT IN THE INTERVIEW</Pill>
      </Pop>
      <Pop x={540} y={500} at={s.cueS(1, "never") - 4}>
        <Panel w={980} h={300} color={C.green} style={{ flexDirection: "row", gap: 30 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <TreeIcon s={1.2} />
            <Txt size={28} font="body">tree 1</Txt>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <Txt size={28} font="body" color={C.dim}>never saw rows</Txt>
            <div style={{ display: "flex", gap: 10 }}><RowChip n={2} size={64} /><RowChip n={4} size={64} /></div>
          </div>
          <Txt size={70} color={C.yellow}>→</Txt>
          <div style={{ padding: "18px 26px", borderRadius: 18, border: `4px solid ${C.yellow}`, background: alpha(C.yellow, 0.15) }}>
            <Txt size={40} color={C.yellow}>FREE TEST SET</Txt>
          </div>
        </Panel>
      </Pop>
      <Pop x={540} y={760} at={s.cueS(1, "third") - 4}>
        <Txt size={44}>about <span style={{ color: C.yellow }}>1 in 3 rows</span> are left out (≈ 37%)</Txt>
      </Pop>
      <Pop x={540} y={920} at={s.cueS(2, "called") - 4}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 26px", borderRadius: 999, background: alpha(C.yellow, 0.16), border: `3px solid ${C.yellow}` }}>
          <span style={{ fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, letterSpacing: "0.16em", color: C.dim }}>THE TERM</span>
          <span style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 38, color: C.text, whiteSpace: "nowrap" }}>OUT-OF-BAG (OOB) SCORE</span>
        </div>
      </Pop>
      <Pop x={540} y={1050} at={s.cueS(2, "separate") - 4}>
        <Txt size={38} font="body">left <span style={{ color: C.yellow }}>out of the bag</span> → a free validation score</Txt>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 5 — RANDOM #2: FEATURES. 9 columns; each split lights a random 3; √9 = 3; the strong column can't dominate
const COLS = ["salary", "age", "city", "loans", "credit score", "job", "rent", "savings", "EMI"];
const SETS = [[0, 2, 8], [1, 3, 7], [4, 5, 6], [0, 3, 6]];
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const SPLIT = s.cueS(1, "split,");
  const NEXT = s.cueS(2, "next");
  const STRONG = s.sent(3).from;
  const k = frame < SPLIT - 2 ? -1 : frame < NEXT - 2 ? 0 : frame < STRONG ? 1 : 2 + (Math.floor((frame - STRONG) / 45) % 2);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Pill color={C.violet} size={36} solid>RANDOM THING #2: FEATURES</Pill>
      </Pop>
      <Pop x={540} y={360} at={s.sent(1).from - 6}>
        <Txt size={40} font="body">at <span style={{ color: C.violet }}>every split</span>, only a random few columns</Txt>
      </Pop>
      <div style={{ position: "absolute", left: 60, right: 60, top: 440, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
        {COLS.map((c, i) => {
          const on = k >= 0 && SETS[k].includes(i);
          const strong = i === 4 && frame >= STRONG - 4;
          return (
            <Pop key={c} x={0} y={0} at={s.sent(1).from - 4 + i * 2} anchor="left" style={{ position: "relative", transform: "none" }}>
              <div style={{ padding: "14px 24px", borderRadius: 16, background: on ? C.violet : "rgba(255,255,255,0.05)", border: `3px solid ${strong ? C.yellow : on ? C.violet : alpha(C.text, 0.25)}`, boxShadow: on ? `0 0 20px ${C.violet}` : strong ? `0 0 20px ${C.yellow}` : undefined, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 38, color: on ? C.ink : alpha(C.text, 0.75) }}>{strong ? "★ " : ""}{c}</div>
            </Pop>
          );
        })}
      </div>
      <Pop x={540} y={760} at={SPLIT - 2}>
        <Txt size={34} font="body" color={C.dim}>split {k + 1}: these 3 only</Txt>
      </Pop>
      <Pop x={540} y={900} at={s.cueS(1, "square") - 4}>
        <Panel w={760} h={170} color={C.violet} style={{ flexDirection: "row", gap: 30 }}>
          <Txt size={36} font="body">classification:</Txt>
          <Txt size={72} font="mono" color={C.yellow} glow>√9 = 3</Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={1100} at={s.cueS(3, "explore") - 4}>
        <Pill color={C.yellow} size={34}>★ the strongest column can't take over every tree</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 6 — THE CLASS TEST: 5 students × 10 questions, each wrong on different questions (8/10 each); the majority answer
// per question gets 10/10 → different mistakes cancel out, like different trees.
const WRONG = [[1, 6], [3, 8], [0, 5], [2, 9], [4, 7]];
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s6");
  const MIS = s.sent(1).from;
  const MAJ = s.cueS(2, "majority");
  const cell = 68;
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Txt size={46}>5 students · <span style={{ color: C.orange }}>the same 10-question test</span></Txt>
      </Pop>
      <Pop x={540} y={720} at={s.cueS(0, "students") - 4}>
        <Panel w={1010} h={720} color={C.orange} style={{ gap: 8 }}>
          <div style={{ display: "flex", gap: 6, marginLeft: 150 }}>
            {Array.from({ length: 10 }, (_, q) => <div key={q} style={{ width: cell, textAlign: "center", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 22, color: C.dim }}>Q{q + 1}</div>)}
          </div>
          {WRONG.map((w, st) => {
            const rowAt = s.cueS(0, "students") + st * 6;
            return (
              <div key={st} style={{ display: "flex", alignItems: "center", gap: 6, opacity: ease(frame, [rowAt, rowAt + 6], [0, 1]) }}>
                <div style={{ width: 144, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 28, color: C.text }}>student {st + 1}</div>
                {Array.from({ length: 10 }, (_, q) => {
                  const bad = w.includes(q);
                  const show = !bad || frame >= MIS + st * 8;
                  return <div key={q} style={{ width: cell, height: 62, borderRadius: 10, background: bad && show ? alpha(C.red, 0.3) : alpha(C.green, 0.18), border: `3px solid ${bad && show ? C.red : alpha(C.green, 0.6)}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 32, color: bad && show ? C.red : C.green }}>{bad && show ? "✗" : "✓"}</div>;
                })}
                <div style={{ width: 70, marginLeft: 8, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 26, color: C.dim, opacity: ease(frame, [MIS + 40, MIS + 50], [0, 1]) }}>8/10</div>
              </div>
            );
          })}
          <div style={{ width: 900, height: 3, background: alpha(C.yellow, 0.6), margin: "6px 0", opacity: ease(frame, [MAJ - 4, MAJ + 4], [0, 1]) }} />
          <div style={{ display: "flex", alignItems: "center", gap: 6, opacity: ease(frame, [MAJ - 4, MAJ + 4], [0, 1]) }}>
            <div style={{ width: 144, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 25, color: C.yellow }}>MAJORITY</div>
            {Array.from({ length: 10 }, (_, q) => {
              const p = ease(frame, [MAJ + q * 3, MAJ + q * 3 + 5], [0, 1]);
              return <div key={q} style={{ width: cell, height: 62, borderRadius: 10, background: C.green, opacity: p, transform: `scale(${0.6 + 0.4 * p})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 32, color: C.ink }}>✓</div>;
            })}
            <div style={{ width: 70, marginLeft: 8, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 26, color: C.yellow, opacity: ease(frame, [MAJ + 34, MAJ + 42], [0, 1]) }}>10/10</div>
          </div>
        </Panel>
      </Pop>
      <Pop x={540} y={1150} at={s.cueS(2, "cancel") - 4}>
        <Pill color={C.green} size={36}>different mistakes cancel out = different trees</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 7 — THE PERFECT INTERVIEW ANSWER (save moment)
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s7");
  const R = [
    { n: "1", t: "random ROWS per tree", sub: "bootstrapping (bagging)", w: "1:", c: C.cyan },
    { n: "2", t: "random FEATURES per split", sub: "√p columns for classification", w: "2:", c: C.violet },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={s.sent(0).from - 4}>
        <Txt size={56} color={C.yellow} glow>THE PERFECT ANSWER</Txt>
      </Pop>
      {R.map((r, i) => (
        <Pop key={r.n} x={540} y={470 + i * 240} at={s.cueS(1, r.w) - 4}>
          <Panel w={980} h={200} color={r.c} style={{ flexDirection: "row", justifyContent: "flex-start", gap: 30, padding: "0 36px" }}>
            <div style={{ width: 90, height: 90, borderRadius: 45, background: r.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 52, color: C.ink }}>{r.n}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <Txt size={48}>{r.t}</Txt>
              <Txt size={32} font="body" color={C.dim}>{r.sub}</Txt>
            </div>
          </Panel>
        </Pop>
      ))}
      <Pop x={540} y={930} at={s.cueS(1, "Together,") - 4}>
        <Txt size={42}>→ different trees → <span style={{ color: C.green }}>mistakes cancel out</span></Txt>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1040, display: "flex", justifyContent: "center", opacity: ease(frame, [s.cueS(2, "Save") - 4, s.cueS(2, "Save") + 4], [0, 1]) }}>
        <Pill color={C.green} size={36}>
          <Bookmark size={36} color={C.green} />
          SAVE THIS FOR YOUR INTERVIEW
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 8 — QUIZ + END CARD: 16 features → each split looks at? (answer C, 4 = √16)
const OPTS = [{ l: "16", c: C.cyan }, { l: "8", c: C.orange }, { l: "4", c: C.green }, { l: "1", c: C.violet }];
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  const P0 = s.sent(0).from;
  const W = s.cueS(0, "split");
  const VOTE = s.cueS(0, "Vote");
  const FOL = s.sent(1).from;
  const clear = ease(frame, [FOL - 10, FOL], [0, 1]);
  return (
    <AbsoluteFill>
      {clear < 1 ? (
        <AbsoluteFill style={{ opacity: 1 - clear, transform: `translateY(${-30 * clear}px)` }}>
          <Pop x={540} y={260} at={P0 - 6}>
            <Pill color={C.yellow} size={46}>QUICK QUESTION!</Pill>
          </Pop>
          <Pop x={540} y={450} at={P0 + 4}>
            <Txt size={44}>random forest classifier · <span style={{ color: C.violet }}>16 features</span></Txt>
          </Pop>
          <Pop x={540} y={620} at={W - 8}>
            <Txt size={54} color={C.yellow} glow>each split looks at…?</Txt>
          </Pop>
          {OPTS.map((o, i) => (
            <Pop key={o.l} x={540} y={760 + i * 110} at={W + 4 + i * 4}>
              <div style={{ width: 700, height: 92, boxSizing: "border-box", borderRadius: 20, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(o.c, 0.8)}` }}>
                <div style={{ width: 58, height: 58, borderRadius: 29, background: o.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 34, color: C.ink }}>{"ABCD"[i]}</div>
                <Txt size={44}>{o.l} {o.l === "1" ? "feature" : "features"}</Txt>
              </div>
            </Pop>
          ))}
          <div style={{ transform: "scale(1.35)", transformOrigin: "540px 1240px", position: "absolute", inset: 0 }}>
            <PollHint at={VOTE - 2} out={FOL - 4} y={1240} />
          </div>
        </AbsoluteFill>
      ) : null}
      {frame >= FOL - 6 ? (
        <Cta FOL={FOL} FOLW={s.cueS(1, "follow")} DATAW={s.cueS(1, "more")} SIMPLE={s.cueS(1, "questions!")} line1="share it & follow for more" line2="INTERVIEW Qs!"
          chips={[{ l: "Random rows", c: C.cyan }, { l: "Random features", c: C.violet }, { l: "Out-of-bag", c: C.yellow }, { l: "Errors cancel", c: C.green }]} />
      ) : null}
    </AbsoluteFill>
  );
};
