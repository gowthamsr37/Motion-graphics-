// ML Interview Series cover (unnumbered): explain multicollinearity.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const STEPS = [
  { k: "WHAT", d: "features carry the same info", c: IC.cyan },
  { k: "WHY", d: "unstable, wrong-sign coefficients", c: "#FB923C" },
  { k: "DETECT", d: "heatmap + VIF > 5 / 10", c: "#4ADE80" },
  { k: "FIX", d: "drop · combine · Ridge/Lasso · PCA", c: IC.violet },
];
const Diagram: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      {["experience", "age"].map((t, i) => (
        <React.Fragment key={t}>
          {i ? <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: IC.yellow }}>≈</div> : null}
          <div style={{ padding: "14px 30px", borderRadius: 18, border: `4px solid ${i ? "#4ADE80" : IC.cyan}`, fontFamily: F, fontWeight: 800, fontSize: 40, color: IC.ink }}>{t}</div>
        </React.Fragment>
      ))}
    </div>
    {STEPS.map((st, i) => (
      <DBox key={st.k} c={st.c} style={{ left: 0, top: 130 + i * 160, width: 860, height: 136, flexDirection: "row", justifyContent: "flex-start", gap: 26, padding: "0 28px", borderWidth: 4 }}>
        <div style={{ width: 190, padding: "8px 0", borderRadius: 14, background: st.c, fontFamily: F, fontWeight: 800, fontSize: 36, color: "#0A0F2E", textAlign: "center" }}>{st.k}</div>
        <div style={{ fontWeight: 800, fontSize: 32, color: IC.ink, whiteSpace: "nowrap" }}>{st.d}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["EXPLAIN", "MULTI-", "COLLINEARITY"]}
    sizes={[112, 120, 104]}
    sub={<>The answer that gets you <Hi>selected</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Stable", b: "Coefficients", i: "shield", c: IC.cyan },
      { a: "Trustworthy", b: "p-values", i: "check", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "target", c: IC.cyan },
    ]}
  />
);
