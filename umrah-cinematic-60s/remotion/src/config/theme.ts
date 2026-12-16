import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fon disimpan secara tempatan dalam public/fonts (lesen SIL OFL) — render tidak bergantung pada internet.
const faces: [string, string, string][] = [
  ["Cinzel", "400", "cinzel-latin-400-normal.woff2"],
  ["Cinzel", "600", "cinzel-latin-600-normal.woff2"],
  ["Cinzel", "700", "cinzel-latin-700-normal.woff2"],
  ["Montserrat", "300", "montserrat-latin-300-normal.woff2"],
  ["Montserrat", "400", "montserrat-latin-400-normal.woff2"],
  ["Montserrat", "500", "montserrat-latin-500-normal.woff2"],
  ["Montserrat", "600", "montserrat-latin-600-normal.woff2"],
];
faces.forEach(([family, weight, file]) => {
  loadFont({ family, url: staticFile(`fonts/${file}`), weight, format: "woff2" });
});

export const fonts = {
  display: "Cinzel, serif",
  body: "Montserrat, sans-serif",
};

export const colors = {
  gold: "#D4AF37",
  goldSoft: "#E9D29A",
  goldDeep: "#A8842A",
  emerald: "#0B3D2E",
  emeraldDeep: "#06261C",
  cream: "#F5EBD7",
  ink: "#0A0A08",
};

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
