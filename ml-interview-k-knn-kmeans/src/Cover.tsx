// ML Interview Series cover (unnumbered): K in KNN vs K in K-means.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const Diagram: React.FC = () => (
  <>
    {[{ k: "KNN", c: IC.cyan, e: "🗳️", a: "K = neighbours that VOTE", b: "supervised · classify a new point" }, { k: "K-MEANS", c: "#FB923C", e: "🧺", a: "K = groups to CREATE", b: "unsupervised · cluster everything" }].map((r, i) => (
      <DBox key={r.k} c={r.c} style={{ left: 0, top: 10 + i * 370, width: 860, height: 340, flexDirection: "column", gap: 10, borderWidth: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}><div style={{ fontSize: 70 }}>{r.e}</div><div style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: r.c }}>{r.k}</div></div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 42, color: IC.ink }}>{r.a}</div>
        <div style={{ fontWeight: 700, fontSize: 28, color: IC.ink, opacity: 0.85 }}>{r.b}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["K IN KNN", "VS K IN", "K-MEANS"]}
    sizes={[130, 130, 130]}
    sub={<>Same letter, <Hi>totally different</Hi> meaning.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Never", b: "Confuse Them", i: "check", c: IC.cyan },
      { a: "How to", b: "Choose K", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
