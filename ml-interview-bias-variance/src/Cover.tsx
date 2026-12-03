// ML Interview Series cover (unnumbered): bias vs variance.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const Bd: React.FC<{ off: number; sp: number; c: string }> = ({ off, sp, c }) => {
  const ang = [0.3, 1.2, 2.0, 2.9, 3.7, 4.5, 5.3, 6.0], rad = [0.9, 0.5, 1.0, 0.7, 0.4, 0.95, 0.6, 0.8];
  return (
    <svg width={190} height={190} viewBox="0 0 200 200">
      {[90, 66, 42, 18].map((r, i) => <circle key={r} cx={100} cy={100} r={r} fill={i % 2 ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.16)"} />)}
      <circle cx={100} cy={100} r={7} fill="#F87171" />
      {ang.map((a, i) => <circle key={i} cx={100 + off + Math.cos(a) * rad[i] * sp} cy={100 - off * 0.7 + Math.sin(a) * rad[i] * sp} r={7} fill={c} stroke="#fff" strokeWidth={1.5} />)}
    </svg>
  );
};
const Diagram: React.FC = () => (
  <>
    {[{ off: 52, sp: 14, t: "HIGH BIAS", d: "too simple · underfits", c: "#FB923C" }, { off: 0, sp: 70, t: "HIGH VARIANCE", d: "too complex · overfits", c: IC.violet }].map((b, i) => (
      <DBox key={b.t} c={b.c} style={{ left: i * 440, top: 10, width: 420, height: 400, flexDirection: "column", gap: 8, borderWidth: 4 }}>
        <Bd off={b.off} sp={b.sp} c={b.c} />
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: b.c }}>{b.t}</div>
        <div style={{ fontWeight: 700, fontSize: 26, color: IC.ink }}>{b.d}</div>
      </DBox>
    ))}
    <DBox c="#4ADE80" style={{ left: 0, top: 440, width: 860, height: 280, flexDirection: "column", gap: 10, borderWidth: 4 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 46, color: IC.ink }}>train <span style={{ color: "#4ADE80" }}>99%</span> · test <span style={{ color: "#F87171" }}>60%</span></div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: IC.violet }}>= high variance</div>
      <div style={{ fontWeight: 700, fontSize: 26, color: IC.ink, opacity: 0.8 }}>spot it · understand the trade-off · fix it</div>
    </DBox>
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["BIAS", "VS", "VARIANCE"]}
    sizes={[140, 110, 130]}
    sub={<>"High bias" was the wrong answer. <Hi>Here's why.</Hi></>}
    diagram={<Diagram />}
    benefits={[
      { a: "Spot", b: "Under/Overfit", i: "check", c: IC.cyan },
      { a: "The", b: "Trade-off", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
