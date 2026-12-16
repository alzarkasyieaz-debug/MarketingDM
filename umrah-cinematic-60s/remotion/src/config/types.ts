export type Media =
  | { kind: "footage"; file: string; startFrom?: number; label: string }
  | {
      kind: "ai";
      /** Laluan fail selepas klip AI dijana, cth. "ai-clips/S4_kaabah.mp4". */
      file: string;
      /** Tukar kepada true selepas fail diletakkan dalam public/. */
      ready: boolean;
      label: string;
      promptRef: string;
    };

export type Shot = {
  from: number; // saat
  dur: number; // saat
  media: Media;
  zoom?: "in" | "out" | "none";
  pan?: "left" | "right" | "up" | "none";
};

export type Title = {
  from: number;
  dur: number;
  text: string;
  /** "headline" = Cinzel emas di sepertiga atas; "kicker" = Montserrat kecil */
  style?: "headline" | "kicker";
};

export type Subtitle = { from: number; dur: number; text: string };

export type Cut = {
  id: string;
  durationSec: number;
  shots: Shot[];
  titles: Title[];
  subtitles: Subtitle[];
  /** Saat kad akhir jenama bermula */
  endCardAt: number;
  /** Saat kilatan cahaya peralihan antara babak */
  flashes: number[];
};
