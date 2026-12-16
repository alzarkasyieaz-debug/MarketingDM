import React from "react";
import { colors } from "../config/theme";

/** Bintang lapan (Rub el Hizb) — motif geometri Islam ringkas, tiada kaligrafi. */
export const starPath = (cx: number, cy: number, r: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI / 8) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.72;
    pts.push(`${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`);
  }
  return `M${pts.join("L")}Z`;
};

export const EightPointStar: React.FC<{
  size: number;
  stroke?: string;
  strokeWidth?: number;
  dash?: number; // 0..1 kadar lukisan
  rotate?: number;
  fill?: string;
}> = ({ size, stroke = colors.gold, strokeWidth = 2, dash = 1, rotate = 0, fill = "none" }) => {
  const r = size / 2 - strokeWidth;
  const d = starPath(size / 2, size / 2, r);
  const len = r * 2 * Math.PI * 1.25;
  return (
    <svg width={size} height={size} style={{ transform: `rotate(${rotate}deg)`, overflow: "visible" }}>
      <path d={d} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeDasharray={len} strokeDashoffset={len * (1 - dash)} />
      <circle cx={size / 2} cy={size / 2} r={r * 0.42} fill="none" stroke={stroke} strokeWidth={strokeWidth * 0.6} strokeDasharray={len} strokeDashoffset={len * (1 - dash)} opacity={0.8} />
    </svg>
  );
};

/** Corak jubin halus untuk latar (opacity rendah). */
export const PatternTile: React.FC<{ opacity?: number; offset?: number }> = ({ opacity = 0.06, offset = 0 }) => {
  const cell = 180;
  return (
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity }}>
      <defs>
        <pattern id="girih" width={cell} height={cell} patternUnits="userSpaceOnUse" patternTransform={`translate(${offset} ${offset * 0.5})`}>
          <path d={starPath(cell / 2, cell / 2, cell * 0.42)} fill="none" stroke={colors.gold} strokeWidth={1.4} />
          <path d={starPath(0, 0, cell * 0.2)} fill="none" stroke={colors.gold} strokeWidth={1} />
          <path d={starPath(cell, 0, cell * 0.2)} fill="none" stroke={colors.gold} strokeWidth={1} />
          <path d={starPath(0, cell, cell * 0.2)} fill="none" stroke={colors.gold} strokeWidth={1} />
          <path d={starPath(cell, cell, cell * 0.2)} fill="none" stroke={colors.gold} strokeWidth={1} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#girih)" />
    </svg>
  );
};

/** Bingkai nipis emas dengan bucu bintang — premium, tidak mengganggu. */
export const OrnamentFrame: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
    <div style={{ position: "absolute", inset: 44, border: `1.5px solid ${colors.gold}55` }} />
    {[
      [44, 44],
      [1036, 44],
      [44, 1876],
      [1036, 1876],
    ].map(([x, y], i) => (
      <div key={i} style={{ position: "absolute", left: x - 14, top: y - 14 }}>
        <EightPointStar size={28} strokeWidth={1.5} />
      </div>
    ))}
  </div>
);
