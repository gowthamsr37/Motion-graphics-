// Generic cover from src/data.json: cheat sheet → grid of item cards; myth → wrong box + right box.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import DATA from "./data.json";
import { ITEMS } from "./scenes/Scenes";
import { theme } from "./theme";

const F = theme.fonts.display;
const CV = (DATA as any).cover as { lines: [string, string, string]; sizes: [number, number, number]; sub: string; kicker?: string; wrong?: string; right?: string; rightE?: string; benefits: { a: string; b: string; i: "check" | "target" | "shield" }[] };
const sub = (t: string) => t.split(/(\*\*[^*]+\*\*)/).map((p, i) => (p.startsWith("**") ? <Hi key={i}>{p.slice(2, -2)}</Hi> : <React.Fragment key={i}>{p}</React.Fragment>));
const Grid: React.FC = () => {
  const n = ITEMS.length, rows = Math.ceil(n / 2), h = Math.floor((740 - (rows - 1) * 20) / rows);
  return (
    <>
      {ITEMS.map((m, i) => {
        const wide = n % 2 === 1 && i === n - 1;
        return (
          <DBox key={m.k} c={m.c} style={{ left: wide ? 0 : (i % 2) * 440, top: 10 + Math.floor(i / 2) * (h + 20), width: wide ? 860 : 420, height: h, justifyContent: "center", flexDirection: wide ? "row" : "column", gap: wide ? 24 : 2, borderWidth: 4 }}>
            <div style={{ fontSize: Math.min(70, h * 0.3) }}>{m.e}</div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ fontFamily: F, fontWeight: 800, fontSize: m.k.length > 11 ? 36 : 46, color: m.c, whiteSpace: "nowrap" }}>{m.k}</div>
              <div style={{ fontWeight: 800, fontSize: 27, color: IC.ink }}>{m.use}</div>
            </div>
          </DBox>
        );
      })}
    </>
  );
};
const Myth: React.FC = () => (
  <>
    <DBox c="#FB7185" style={{ left: 0, top: 10, width: 860, height: 300, justifyContent: "center", gap: 14, borderWidth: 4 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: "#FB7185" }}>❌ {CV.wrong}</div>
      <div style={{ fontWeight: 800, fontSize: 34, color: IC.ink }}>the most common wrong answer</div>
    </DBox>
    <DBox c={IC.yellow} style={{ left: 0, top: 350, width: 860, height: 400, justifyContent: "center", gap: 18, borderWidth: 4 }}>
      <div style={{ fontSize: 110 }}>{CV.rightE}</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 46, color: IC.yellow, padding: "0 20px" }}>✅ {CV.right}</div>
    </DBox>
  </>
);
const BC = [IC.cyan, IC.violet, IC.cyan];
export const Cover: React.FC = () => (
  <InterviewCover
    series={(DATA as any).series === "dsms" ? "DATA SCIENCE MADE SIMPLE" : undefined}
    kicker={CV.kicker}
    lines={CV.lines}
    sizes={CV.sizes}
    sub={<>{sub(CV.sub)}</>}
    diagram={CV.wrong ? <Myth /> : <Grid />}
    benefits={CV.benefits.map((b, i) => ({ ...b, c: BC[i] }))}
  />
);
