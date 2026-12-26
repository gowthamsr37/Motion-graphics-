// The puzzle content for this reel. src/Puzzle.tsx renders any "guess the output" puzzle from this config.
export type Tok = [string, "kw" | "fn" | "col" | "num" | "nul" | "ok" | "dim" | "txt" | "str"];
export type Row = { name: string; value: string; kind: Tok[1]; tag?: string; tagColor?: "bad" | "warn" | "ok"; strike?: boolean };

export const PZ = {
  sub: "get this PySpark wrong",
  tableName: "employees (Spark DataFrame)",
  cols: ["name", "bonus"],
  rows: [
    { name: "Asha", value: "500", kind: "num", tag: "500 = 500", tagColor: "warn", strike: true },
    { name: "Ravi", value: "NULL", kind: "nul", tag: "DROPPED", tagColor: "bad", strike: true },
    { name: "Meena", value: "300", kind: "num" },
    { name: "Kiran", value: "NULL", kind: "nul", tag: "DROPPED", tagColor: "bad", strike: true },
    { name: "Dev", value: "200", kind: "num" },
  ] as Row[],
  glowKept: true,
  fileName: "job.py",
  codeSize: 42,
  code: [
    [["df", "txt"], [".", "txt"], ["filter", "fn"], ["(", "txt"], ["df", "txt"], [".", "txt"], ["bonus", "col"], [" != ", "kw"], ["500", "num"], [")", "txt"]],
    [["  .", "txt"], ["count", "fn"], ["()", "txt"]],
  ] as Tok[][],
  fixSize: 36,
  fix: [
    [["df", "txt"], [".", "txt"], ["filter", "fn"], ["((", "txt"], ["df", "txt"], [".", "txt"], ["bonus", "col"], [" != ", "kw"], ["500", "num"], [") |", "txt"]],
    [["  df", "txt"], [".", "txt"], ["bonus", "col"], [".", "txt"], ["isNull", "ok"], ["()).", "txt"], ["count", "fn"], ["()", "txt"], ["  # 4", "dim"]],
  ] as Tok[][],
  options: [
    { k: "A", v: "4" },
    { k: "B", v: "2" },
    { k: "C", v: "3" },
    { k: "D", v: "Error" },
  ],
  optSize: 44,
  answer: 1,
  whySize: 40,
  why: [["NULL", "nul"], [" != ", "kw"], ["500", "num"], ["  ->  ", "txt"], ["NULL", "nul"], [", not ", "txt"], ["True", "ok"]] as Tok[],
  not: "so only 300 and 200 survive = 2",
  wrongSay: "4",
  chips: ["A 4", "B 2"],
  weekly: "coding puzzle",
  cues: { skip: "NULL", div: "drops", fix: "isNull()" },
};
