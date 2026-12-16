import { fontData } from "./fontData";

// Fon Cinzel & Montserrat (SIL OFL) dibenam sebagai data — tiada permintaan rangkaian semasa render.
const faces: [string, string, string][] = [
  ["Cinzel", "400", "cinzel-latin-400-normal"],
  ["Cinzel", "600", "cinzel-latin-600-normal"],
  ["Cinzel", "700", "cinzel-latin-700-normal"],
  ["Montserrat", "300", "montserrat-latin-300-normal"],
  ["Montserrat", "400", "montserrat-latin-400-normal"],
  ["Montserrat", "500", "montserrat-latin-500-normal"],
  ["Montserrat", "600", "montserrat-latin-600-normal"],
];

const toBuffer = (b64: string) => {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
};

// Fon daripada data binari diproses serta-merta; tiada delayRender diperlukan
// (menunggu face.load() boleh tergantung dalam tab pelayar latar semasa render panjang).
if (typeof document !== "undefined") {
  faces.forEach(([family, weight, key]) => {
    const face = new FontFace(family, toBuffer(fontData[key]), { weight });
    document.fonts.add(face);
    face.load().catch((e) => console.warn("Fon gagal dimuat", key, e));
  });
}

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
