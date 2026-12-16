import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Shot } from "../config/types";
import { colors, fonts } from "../config/theme";
import { EightPointStar, PatternTile } from "./GeometricPattern";

const motion = (shot: Shot, p: number) => {
  let scale = 1.06;
  let x = 0;
  let y = 0;
  if (shot.zoom === "in") scale = interpolate(p, [0, 1], [1.02, 1.12]);
  if (shot.zoom === "out") scale = interpolate(p, [0, 1], [1.14, 1.03]);
  if (shot.pan === "left") x = interpolate(p, [0, 1], [30, -30]);
  if (shot.pan === "right") x = interpolate(p, [0, 1], [-30, 30]);
  if (shot.pan === "up") y = interpolate(p, [0, 1], [30, -30]);
  return `scale(${scale}) translate(${x}px, ${y}px)`;
};

/** Placeholder sinematik untuk slot klip AI. Sengaja TIDAK melukis Kaabah/masjid supaya tiada imej herot. */
const AiPlaceholder: React.FC<{ label: string; promptRef: string; p: number }> = ({ label, promptRef, p }) => {
  const sweep = interpolate(p, [0, 1], [-40, 140]);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 38%, #2a4a36 0%, ${colors.emeraldDeep} 45%, #020806 100%)` }}>
      <PatternTile opacity={0.09} offset={p * 60} />
      <AbsoluteFill style={{ background: `linear-gradient(115deg, rgba(0,0,0,0) ${sweep - 25}%, rgba(233,210,154,0.18) ${sweep}%, rgba(0,0,0,0) ${sweep + 25}%)` }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 28, paddingTop: 120 }}>
        <EightPointStar size={120} strokeWidth={2} rotate={p * 45} />
        <div style={{ fontFamily: fonts.body, fontWeight: 600, letterSpacing: 6, fontSize: 26, color: colors.gold, border: `1px solid ${colors.gold}88`, padding: "10px 22px" }}>
          SLOT KLIP AI · {promptRef}
        </div>
        <div style={{ fontFamily: fonts.body, fontWeight: 400, fontSize: 30, color: colors.cream, opacity: 0.85, textAlign: "center", maxWidth: 760, lineHeight: 1.35 }}>
          {label}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MediaLayer: React.FC<{ shot: Shot }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = shot.dur * fps;
  const p = Math.min(1, frame / total);
  const fade = 10;
  const opacity = interpolate(frame, [0, fade, total - fade, total], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const m = shot.media;

  let content: React.ReactNode;
  if (m.kind === "footage" || (m.kind === "ai" && m.ready)) {
    const startFrom = m.kind === "footage" ? Math.round((m.startFrom ?? 0) * fps) : 0;
    content = (
      <OffthreadVideo
        src={staticFile(m.file)}
        startFrom={startFrom}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.04) contrast(1.06) sepia(0.14) brightness(0.98)" }}
      />
    );
  } else {
    content = <AiPlaceholder label={m.label} promptRef={m.promptRef} p={p} />;
  }

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: motion(shot, p) }}>{content}</AbsoluteFill>
    </AbsoluteFill>
  );
};
