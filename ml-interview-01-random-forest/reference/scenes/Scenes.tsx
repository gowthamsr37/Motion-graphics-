// All scenes: S1 hook + title card (frame 0) · S2 the map · S3–S14 the 12 algorithms · S15 which one to use (save) ·
// S16 quiz + end card (no next-reel teaser: standalone reel).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AlgoScene, SUP, UNS } from "../components/Algos";
import { Bookmark } from "../components/Guide";
import { Cta } from "../components/Cta";
import { PollHint } from "../components/Quiz";
import { Panel, Pill, Pop, Txt } from "../components/D2";
import { ease } from "../components/Motion";
import { alpha, glowText, theme } from "../theme";
import { useScene } from "../timing";

const C = theme.colors;

// SCENE 1 — HOOK (frame 0): INTERVIEW QUESTION card; XGBoost, SVM, KNN, logistic regression slam in on their words;
// "which one would you use, and why?"; GUESSING? stamp; SAVE IT.
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const W = [{ t: "XGBoost", w: "XGBoost,", c: SUP }, { t: "SVM", w: "SVM,", c: C.violet }, { t: "KNN", w: "KNN,", c: C.orange }, { t: "Logistic Regression", w: "logistic", c: C.green }];
  const G = s.cueS(1, "guess.");
  const stamp = ease(frame, [G - 3, G + 4], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Pill color={C.red} size={34} solid>INTERVIEW QUESTION</Pill>
      </Pop>
      <div style={{ position: "absolute", left: 60, right: 60, top: 340, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18 }}>
        {W.map((k, i) => {
          const at = i === 0 ? 0 : s.cueS(0, k.w) - 3;
          const p = ease(frame, [at, at + 6], [0, 1]);
          return (
            <div key={k.t} style={{ opacity: p, transform: `scale(${1.6 - 0.6 * p})`, padding: "14px 30px", borderRadius: 20, background: alpha(k.c, 0.18), border: `4px solid ${k.c}`, boxShadow: `0 0 26px ${alpha(k.c, 0.5)}`, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 60, color: C.text, whiteSpace: "nowrap" }}>{k.t}</div>
          );
        })}
      </div>
      <Pop x={540} y={760} at={s.cueS(0, "which") - 4}>
        <div style={{ textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 92, lineHeight: 1.02, color: C.text, whiteSpace: "nowrap" }}>
          which one would<br />you use, <span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.6) }}>and why?</span>
        </div>
      </Pop>
      {frame >= G - 3 ? (
        <div style={{ position: "absolute", left: 540, top: 1000, transform: `translate(-50%, -50%) rotate(-7deg) scale(${2 - stamp})`, opacity: stamp, padding: "12px 40px", border: `8px solid ${C.red}`, borderRadius: 18, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 90, color: C.red, background: "rgba(10,14,40,0.85)", textShadow: glowText(C.red, 0.5) }}>GUESSING?</div>
      ) : null}
      <Pop x={540} y={1170} at={s.cueS(1, "Save") - 4}>
        <Pill color={C.green} size={36}>
          <Bookmark size={36} color={C.green} />
          SAVE IT · stop guessing
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — THE 2 QUESTIONS (+ some do both)
export const S2: React.FC = () => {
  const s = useScene("s2");
  return (
    <AbsoluteFill>
      <Pop x={540} y={260} at={s.sent(0).from - 4}>
        <Txt size={58}>it comes down to <span style={{ color: C.yellow }}>2 questions</span></Txt>
      </Pop>
      <Pop x={540} y={470} at={s.cueS(1, "1:") - 4}>
        <Panel w={980} h={190} color={UNS} style={{ flexDirection: "row", justifyContent: "flex-start", gap: 30, padding: "0 36px" }}>
          <div style={{ width: 90, height: 90, borderRadius: 45, background: UNS, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 52, color: C.ink }}>1</div>
          <Txt size={44}>do you have the answers (labels)?</Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={740} at={s.cueS(1, "2:") - 4}>
        <Panel w={980} h={260} color={SUP} style={{ gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 90, height: 90, borderRadius: 45, background: SUP, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 52, color: C.ink }}>2</div>
            <Txt size={44}>a number, or a category?</Txt>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <Pill color={C.yellow} size={30}>number = REGRESSION</Pill>
            <Pill color={C.green} size={30}>category = CLASSIFICATION</Pill>
          </div>
        </Panel>
      </Pop>
      <Pop x={540} y={1000} at={s.cueS(1, "both.") - 4}>
        <Pill color={C.violet} size={38} solid>SOME ALGORITHMS DO BOTH</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

const y = (c: string) => <span style={{ color: C.yellow }}>{c}</span>;
export const A1: React.FC = () => <AlgoScene id="s3" n={1} name="Linear Regression" fam="REGRESSION ONLY" c={C.yellow} kind="lin" cues={["line", "rent."]} takeW="Regression" take={<>predicts {y("a number")} · regression only</>} uses={["rent", "sales forecast"]} />;
export const A2: React.FC = () => <AlgoScene id="s4" n={2} name="Logistic Regression" fam="CLASSIFICATION" c={C.green} kind="log" cues={["turns", "80%,"]} takeW="classification." take={<>despite the name: {y("classification")}</>} uses={["will they buy?", "churn"]} />;
export const A3: React.FC = () => <AlgoScene id="s5" n={3} name="Naive Bayes" fam="CLASSIFICATION · TEXT" c={C.green} kind="bayes" cues={["Free,", "winner,", "urgent?"]} takeW="Classification" take={<>word probabilities → {y("spam or not")}</>} uses={["spam filter", "sentiment"]} />;
export const A4: React.FC = () => <AlgoScene id="s6" n={4} name="Decision Tree" fam="REGRESSION + CLASSIFICATION" c={C.violet} kind="tree" cues={["Salary", "loans?", "classification,", "regression,"]} takeW="regression," take={<>leaf = {y("a class")} or {y("a number")}</>} uses={["loan approval", "loan amount"]} />;
export const A5: React.FC = () => <AlgoScene id="s7" n={5} name="Random Forest" fam="REGRESSION + CLASSIFICATION" c={C.violet} kind="forest" cues={["Hundreds", "vote:", "regression,"]} takeW="regression," take={<>trees {y("vote")} (class) or {y("average")} (number)</>} uses={["fraud", "house price"]} />;
export const A6: React.FC = () => <AlgoScene id="s8" n={6} name="Gradient Boosting" fam="REGRESSION + CLASSIFICATION" c={C.violet} kind="boost" cues={["after", "fixing"]} takeW="prices" take={<>{y("prices")} (regression) · {y("fraud")} (classification)</>} uses={["Kaggle", "ad clicks"]} />;
export const A7: React.FC = () => <AlgoScene id="s9" n={7} name="K Nearest Neighbours" fam="REGRESSION + CLASSIFICATION" c={C.violet} kind="knn" cues={["closest", "majority", "regression,"]} takeW="regression," take={<>neighbours' {y("majority")} or {y("average")}</>} uses={["recommendations", "rent estimate"]} />;
export const A8: React.FC = () => <AlgoScene id="s10" n={8} name="Support Vector Machine" fam="REGRESSION + CLASSIFICATION" c={C.violet} kind="svm" cues={["widest", "support", "regression"]} takeW="regression" take={<>a street {y("between")} classes, or {y("around")} the data</>} uses={["text classification", "SVR forecasts"]} />;
export const A9: React.FC = () => <AlgoScene id="s11" n={9} name="K-Means Clustering" fam="CLUSTERING · NO LABELS" c={UNS} kind="kmeans" cues={["drops", "moves"]} takeW="Great" take={<>you pick K · {y("round groups")}</>} uses={["customer segments", "playlists"]} />;
export const A10: React.FC = () => <AlgoScene id="s12" n={10} name="DBSCAN" fam="CLUSTERING · NO LABELS" c={UNS} kind="dbscan" cues={["grows", "noise."]} takeW="Perfect" take={<>no K · {y("any shape")} · finds {y("noise")}</>} uses={["fraud spotting", "odd GPS points"]} />;

// SCENE 13 — WHAT TO SAY IN THE INTERVIEW (save moment)
const ROWS = [
  { q: "a number?", a: "Linear Reg · Random Forest · Boosting", w: "number?", c: C.yellow },
  { q: "a category?", a: "Logistic · Naive Bayes · Random Forest", w: "category?", c: C.green },
  { q: "no labels?", a: "K-Means · DBSCAN", w: "labels?", c: UNS },
];
export const S13: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s13");
  return (
    <AbsoluteFill>
      <Pop x={540} y={260} at={s.sent(0).from - 4}>
        <Txt size={58} color={C.yellow} glow>SAY THIS IN THE INTERVIEW</Txt>
      </Pop>
      <Pop x={540} y={690} at={s.sent(0).from + 10}>
        <Panel w={1000} h={480} color={C.cyan} style={{ gap: 4 }}>
          {ROWS.map((r, i) => {
            const p = ease(frame, [s.cueS(0, r.w) - 2, s.cueS(0, r.w) + 6], [0, 1]);
            return (
              <div key={r.q} style={{ width: 920, display: "flex", alignItems: "center", gap: 18, padding: "16px 0", borderTop: i ? `2px solid ${alpha(C.text, 0.08)}` : undefined, opacity: 0.3 + 0.7 * p }}>
                <div style={{ width: 240, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 32, color: C.text, whiteSpace: "nowrap" }}>{r.q}</div>
                <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 30, color: C.text, padding: "8px 18px", borderRadius: 14, background: alpha(r.c, 0.18), border: `3px solid ${r.c}`, whiteSpace: "nowrap" }}>{r.a}</div>
              </div>
            );
          })}
        </Panel>
      </Pop>
      <Pop x={540} y={1030} at={s.cueS(1, "Save") - 4}>
        <Pill color={C.green} size={36}>
          <Bookmark size={36} color={C.green} />
          SAVE + SEND TO A FRIEND
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 14 — QUIZ + END CARD: Netflix groups viewers with similar taste, no labels: which algorithm? (answer B, K-Means)
const OPTS = [{ l: "Linear Regression", c: C.cyan }, { l: "Logistic Regression", c: C.orange }, { l: "Random Forest", c: C.green }, { l: "Naive Bayes", c: C.violet }];
export const S14: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s14");
  const P0 = s.sent(0).from;
  const W = s.cueS(0, "both");
  const VOTE = s.cueS(0, "Vote");
  const FOL = s.sent(1).from;
  const clear = ease(frame, [FOL - 10, FOL], [0, 1]);
  return (
    <AbsoluteFill>
      {clear < 1 ? (
        <AbsoluteFill style={{ opacity: 1 - clear, transform: `translateY(${-30 * clear}px)` }}>
          <Pop x={540} y={260} at={P0 - 6}>
            <Pill color={C.yellow} size={44}>INTERVIEW QUESTION!</Pill>
          </Pop>
          <Pop x={540} y={470} at={P0 + 4}>
            <Txt size={44}>which can do <span style={{ color: C.violet }}>BOTH</span>?</Txt>
          </Pop>
          <Pop x={540} y={660} at={W - 8}>
            <Txt size={48} color={C.yellow} glow>regression + classification</Txt>
          </Pop>
          {OPTS.map((o, i) => (
            <Pop key={o.l} x={540} y={790 + i * 110} at={W + 4 + i * 4}>
              <div style={{ width: 860, height: 92, boxSizing: "border-box", borderRadius: 20, display: "flex", alignItems: "center", gap: 24, padding: "0 24px", background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(o.c, 0.8)}` }}>
                <div style={{ width: 58, height: 58, borderRadius: 29, background: o.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 34, color: C.ink }}>{"ABCD"[i]}</div>
                <Txt size={42}>{o.l}</Txt>
              </div>
            </Pop>
          ))}
          <div style={{ transform: "scale(1.35)", transformOrigin: "540px 1260px", position: "absolute", inset: 0 }}>
            <PollHint at={VOTE - 2} out={FOL - 4} y={1260} />
          </div>
        </AbsoluteFill>
      ) : null}
      {frame >= FOL - 6 ? (
        <Cta FOL={FOL} FOLW={s.cueS(1, "Follow")} DATAW={s.cueS(1, "data")} SIMPLE={s.cueS(1, "simple!")}
          chips={[{ l: "Regression", c: C.yellow }, { l: "Classification", c: C.green }, { l: "Both", c: C.violet }, { l: "Clustering", c: UNS }]} />
      ) : null}
    </AbsoluteFill>
  );
};
