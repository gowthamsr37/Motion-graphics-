import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import { theme } from "./theme";

const EXT = "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF";
const faces: { family: string; file: string; weight: string; range?: string }[] = [
  ...["500", "700"].flatMap((weight) => [
    { family: "Oswald", file: `oswald-latin-${weight}-normal.woff2`, weight },
    { family: "Oswald", file: `oswald-latin-ext-${weight}-normal.woff2`, weight, range: EXT },
    { family: "Plex Mono", file: `ibm-plex-mono-latin-${weight}-normal.woff2`, weight },
    { family: "Plex Mono", file: `ibm-plex-mono-latin-ext-${weight}-normal.woff2`, weight, range: EXT },
  ]),
  ...["500", "600", "700"].map((weight) => ({ family: "Fredoka", file: `fredoka-latin-${weight}-normal.woff2`, weight })),
  { family: "Special Elite", file: "special-elite-latin-400-normal.woff2", weight: "400" },
  ...["600", "800"].map((weight) => ({ family: "Inter", file: `inter-latin-${weight}-normal.woff2`, weight })),
];

const handle = delayRender("Loading fonts");

Promise.all(
  faces.map(async ({ family, file, weight, range }) => {
    const face = new FontFace(family, `url('${staticFile(`fonts/${file}`)}') format('woff2')`, { weight, ...(range ? { unicodeRange: range } : {}) });
    await face.load();
    document.fonts.add(face);
  }),
)
  .then(() => continueRender(handle))
  .catch((err) => cancelRender(err));
