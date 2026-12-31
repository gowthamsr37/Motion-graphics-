const { chromium } = require("playwright"); const fs = require("fs");
(async () => {
  const only = process.argv[2]; const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }); const p = await b.newPage(); p.on("pageerror", (e) => console.log("ERR", e.message));
  await p.setContent("<body></body>"); await p.addScriptTag({ path: "toy.bundle.js" }); fs.mkdirSync("out", { recursive: true });
  const J = [["coin", "coin", {}], ["coin_sleep", "coin", { face: "sleep" }], ["coin_shock", "coin", { face: "shock" }], ["bad", "coin", { bad: true }], ["coin_mask", "coin", { mask: true }], ...["awake", "sleep", "alert", "talk"].map((s) => ["guard_" + s, "guard", s]), ...["idle", "look", "wow", "talk", "say", "blink"].map((s) => ["cat_" + s, "cat", s]), ...["olivia", "ben", "zoe", "tim"].flatMap((w) => ["idle", "talk", "say", "blink", "wow"].map((s) => [w + "_" + s, w, s])), ...["walletSleep", "walletTalk", "house", "crate", "phone", "wallet", "walletSad", "atm", "vault", "sun", "moon", "siren", "laptop"].map((s) => [s, "prop", s])];
  for (const [n, k, a] of J) { if (only && !n.startsWith(only)) continue; const u = await p.evaluate(([k, a, ry]) => shot(k, a, ry), [k, a, k === "coin" ? -0.2 : -0.28]); fs.writeFileSync(`out/${n}.png`, Buffer.from(u.split(",")[1], "base64")); }
  await b.close();
})();
