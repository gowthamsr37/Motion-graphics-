// seconds per frame of a few frames in an existing bundle: node scripts/time.mjs <bundle> frame...
import { openBrowser, renderFrames, selectComposition } from "@remotion/renderer"; import path from "node:path"; import fs from "node:fs";
const [b, ...F] = process.argv.slice(2), ex = process.env.BROWSER, br = await openBrowser("chrome", { browserExecutable: ex }), serveUrl = path.resolve(b), composition = await selectComposition({ serveUrl, id: "Ep2", puppeteerInstance: br, browserExecutable: ex });
for (const f of F) { const s = []; let l = Date.now(); await renderFrames({ composition, serveUrl, puppeteerInstance: br, browserExecutable: ex, scale: 2, imageFormat: "jpeg", jpegQuality: 93, outputDir: null, onFrameBuffer: () => {}, inputProps: {}, concurrency: 1, muted: true, frameRange: [+f, +f + 5], onStart: () => {}, onFrameUpdate: () => { s.push(Date.now() - l); l = Date.now(); } }); console.log(f, s.join(" ")); }
await br.close({ silent: true });
