// ML Interview Series Q#1 cover on the series template (src/components/InterviewCover.tsx).
import React from "react";
import { DBox, Hi, IC, InterviewCover, MiniTree } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const T: React.CSSProperties = { fontFamily: F, fontWeight: 800, fontSize: 31, lineHeight: 1.12, color: IC.ink };
const P: React.CSSProperties = { fontWeight: 600, fontSize: 25, lineHeight: 1.22, color: IC.ink };
const arrow = (d: string) => <path d={d} fill="none" stroke="#A5B4FC" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />;

const Diagram: React.FC = () => (
  <>
    <svg style={{ position: "absolute", inset: 0 }} width={860} height={760} viewBox="0 0 860 760">
      {arrow("M300 60 H210 V118 M196 104 L210 120 L224 104")}
      {arrow("M560 60 H650 V118 M636 104 L650 120 L664 104")}
      {arrow("M210 480 V500 H650 V480 M430 500 V520 M416 506 L430 522 L444 506")}
      {arrow("M180 676 V740 H260 M680 676 V740 H600")}
    </svg>
    <DBox c={IC.cyan} style={{ left: 280, top: 0, width: 300, height: 104, justifyContent: "center" }}>
      <div style={{ ...T, fontSize: 36 }}>Training Data</div>
      <div style={{ ...P, fontSize: 24, opacity: 0.85 }}>(Rows × Features)</div>
    </DBox>
    <DBox c={IC.cyan} style={{ left: 0, top: 128, width: 410, height: 350, padding: "16px 18px", gap: 8 }}>
      <div style={T}>1. Random Sampling<br />of Rows <span style={{ color: IC.yellow }}>(Bagging)</span></div>
      <svg width={130} height={96} viewBox="0 0 150 110">
        {[16, 44, 72].map((y) => <ellipse key={y} cx={62} cy={y} rx={50} ry={14} fill="none" stroke={IC.cyan} strokeWidth={6} />)}
        <path d="M12 16 V72 M112 16 V72" stroke={IC.cyan} strokeWidth={6} />
        <circle cx={118} cy={78} r={26} fill="#1E1B4B" stroke={IC.violet} strokeWidth={5} />
        <path d="M104 70 H112 L124 86 H132 M104 86 H112 L124 70 H132 M128 64 L134 70 L128 76 M128 80 L134 86 L128 92" stroke={IC.violet} strokeWidth={4} fill="none" strokeLinecap="round" />
      </svg>
      <div style={P}>Each tree trains on a <Hi>random sample</Hi> of rows (with replacement).</div>
    </DBox>
    <DBox c={IC.violet} style={{ left: 450, top: 128, width: 410, height: 350, padding: "16px 18px", gap: 8 }}>
      <div style={T}>2. Random Selection<br />of Features</div>
      <div style={{ width: 250, borderRadius: 14, border: "3px solid #E5E7EB", padding: "6px 14px", display: "flex", flexDirection: "column", gap: 4 }}>
        {[["Age", true], ["Salary", true], ["Experience", false]].map(([t, on]) => (
          <div key={t as string} style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 700, fontSize: 26 }}>
            <div style={{ width: 26, height: 26, borderRadius: 6, border: `3px solid ${on ? IC.cyan : "#E5E7EB"}`, background: on ? "rgba(34,211,238,0.3)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: IC.cyan }}>{on ? "✓" : ""}</div>
            {t as string}
          </div>
        ))}
      </div>
      <div style={P}>At each split, only a <Hi>random subset</Hi> of features.</div>
    </DBox>
    <DBox c="#6366F1" style={{ left: 40, top: 528, width: 780, height: 148, flexDirection: "row", justifyContent: "space-around", alignItems: "center", borderWidth: 3, boxShadow: "none" }}>
      {[IC.cyan, IC.violet, IC.yellow].map((c, i) => (
        <React.Fragment key={c}>
          {i === 2 ? <div style={{ fontSize: 40, fontWeight: 800 }}>···</div> : null}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <MiniTree c={c} s={0.62} />
            <div style={{ fontWeight: 800, fontSize: 26 }}>Tree {i === 2 ? "N" : i + 1}</div>
          </div>
        </React.Fragment>
      ))}
    </DBox>
    <DBox c={IC.cyan} style={{ left: 260, top: 694, width: 340, height: 100, justifyContent: "center" }}>
      <div style={{ ...T, fontSize: 34 }}>Final Prediction</div>
      <div style={{ ...P, fontSize: 22, opacity: 0.85 }}>(Majority Vote / Average)</div>
    </DBox>
  </>
);

export const Cover: React.FC = () => (
  <InterviewCover
    q={1}
    lines={["WHAT IS", <>RANDOM <span style={{ color: IC.ink }}>IN</span></>, "RANDOM FOREST?"]}
    sizes={[112, 112, 96]}
    sub={<>Randomness lives in <Hi>two places</Hi> while building trees.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Creates", b: "Diverse Trees", i: "target", c: IC.cyan },
      { a: "Reduces", b: "Overfitting", i: "bars", c: IC.violet },
      { a: "Improves", b: "Generalization", i: "shield", c: IC.cyan },
    ]}
  />
);
