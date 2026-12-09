// ML Interview Series cover (unnumbered): why is Naive Bayes called naive?
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const W = [{ w: "FREE", c: IC.yellow }, { w: "WINNER", c: "#FB923C" }, { w: "LOTTERY", c: IC.violet }];
const Diagram: React.FC = () => (
  <>
    <DBox c="#FB7185" style={{ left: 0, top: 10, width: 860, height: 300, flexDirection: "column", justifyContent: "center", gap: 14, borderWidth: 4 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: "#FB7185" }}>❌ "because it's simple"</div>
      <div style={{ fontWeight: 800, fontSize: 36, color: IC.ink }}>the most common wrong answer</div>
    </DBox>
    <DBox c={IC.yellow} style={{ left: 0, top: 350, width: 860, height: 400, flexDirection: "column", justifyContent: "center", gap: 26, borderWidth: 4 }}>
      <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
        {W.map((x, i) => <React.Fragment key={x.w}><div style={{ padding: "12px 22px", borderRadius: 999, border: `4px solid ${x.c}`, fontFamily: F, fontWeight: 800, fontSize: 36, color: IC.ink }}>{x.w}</div>{i < 2 && <div style={{ width: 10, height: 90, borderRadius: 5, background: "#FB7185" }} />}</React.Fragment>)}
      </div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 46, color: IC.yellow }}>✅ assumes features are INDEPENDENT</div>
    </DBox>
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["WHY IS NAIVE", "BAYES CALLED", "\u201cNAIVE\u201d?"]}
    sizes={[112, 108, 130]}
    sub={<>It's not because it's simple. It's <Hi>one bold assumption</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "The Real", b: "Reason", i: "check", c: IC.cyan },
      { a: "Spam", b: "Example", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
