// The puzzle content for this reel. src/Puzzle.tsx renders any "guess the output" puzzle from this config.
export type Tok = [string, "kw" | "fn" | "col" | "num" | "nul" | "ok" | "dim" | "txt" | "str"];
export type Row = { name: string; value: string; kind: Tok[1]; tag?: string; tagColor?: "bad" | "warn" | "ok"; strike?: boolean };

export const PZ = {
  sub: "get this pandas wrong",
  tableName: "orders.csv",
  cols: ["order_id", "amount"],
  rows: [
    { name: "101", value: '"500"', kind: "str", tag: "TEXT", tagColor: "warn" },
    { name: "102", value: '"300"', kind: "str", tag: "TEXT", tagColor: "warn" },
    { name: "103", value: '"200"', kind: "str", tag: "TEXT", tagColor: "warn" },
  ] as Row[],
  glowKept: false,
  fileName: "puzzle.py",
  codeSize: 40,
  code: [
    [["df", "txt"], [" = ", "txt"], ["pd", "txt"], [".", "txt"], ["read_csv", "fn"], ["(", "txt"], ['"orders.csv"', "str"], [")", "txt"]],
    [["df", "txt"], ["[", "txt"], ['"amount"', "str"], ["]", "txt"], [".", "txt"], ["sum", "fn"], ["()", "txt"]],
  ] as Tok[][],
  fixSize: 38,
  fix: [
    [["pd", "txt"], [".", "txt"], ["to_numeric", "ok"], ["(", "txt"], ["df", "txt"], ["[", "txt"], ['"amount"', "str"], ["])", "txt"], [".", "txt"], ["sum", "fn"], ["()", "txt"]],
    [["# 1000", "dim"]],
  ] as Tok[][],
  options: [
    { k: "A", v: "1000" },
    { k: "B", v: "'500300200'" },
    { k: "C", v: "Error" },
    { k: "D", v: "NaN" },
  ],
  optSize: 34,
  answer: 1,
  whySize: 38,
  why: [['"500"', "str"], ["+", "txt"], ['"300"', "str"], ["+", "txt"], ['"200"', "str"], [" = ", "txt"], ['"500300200"', "ok"]] as Tok[],
  not: "not 500 + 300 + 200 = 1000",
  wrongSay: "1000",
  chips: ["A 1000", "B '500300200'"],
  weekly: "coding puzzle",
  cues: { skip: "text,", div: "joins", fix: "to_numeric()" },
};
