import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts } from "../config/theme";

const goldText: React.CSSProperties = {
  background: `linear-gradient(180deg, #FFF3CF 0%, ${colors.goldSoft} 35%, ${colors.gold} 70%, ${colors.goldDeep} 100%)`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};

/** Tajuk kinetik: perkataan muncul satu-satu (kabur → tajam, naik perlahan). */
export const KineticHeadline: React.FC<{ text: string; durFrames: number }> = ({ text, durFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  const out = interpolate(frame, [durFrames - 14, durFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spacing = interpolate(frame, [0, durFrames], [3, 1], { extrapolateRight: "clamp" });
  const lineW = interpolate(spring({ frame: frame - 6, fps, config: { damping: 200 } }), [0, 1], [0, 220]);
  return (
    <div style={{ position: "absolute", top: 330, left: 90, right: 130, textAlign: "center", opacity: out }}>
      {/* Lapisan gelap lembut supaya teks emas jelas walaupun di atas rakaman terang */}
      <div style={{ position: "absolute", left: -120, right: -120, top: -170, bottom: -150, background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.38) 45%, rgba(0,0,0,0) 72%)" }} />
      <div style={{ position: "relative", fontFamily: fonts.display, fontWeight: 600, fontSize: 74, lineHeight: 1.22, letterSpacing: spacing, filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.85))" }}>
        {words.map((w, i) => {
          const s = spring({ frame: frame - i * 4, fps, config: { damping: 200, mass: 0.8 } });
          return (
            <span key={i} style={{ display: "inline-block", marginRight: 18, opacity: s, transform: `translateY(${(1 - s) * 26}px)`, filter: `blur(${(1 - s) * 8}px)`, ...goldText }}>
              {w}
            </span>
          );
        })}
      </div>
      <div style={{ position: "relative", margin: "26px auto 0", height: 2, width: lineW, background: `linear-gradient(90deg, transparent, ${colors.gold}, transparent)` }} />
    </div>
  );
};

/** Sari kata suara latar — Montserrat, kawasan selamat (atas UI TikTok/Reels). */
export const SubtitleLine: React.FC<{ text: string; durFrames: number }> = ({ text, durFrames }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 8, durFrames - 8, durFrames], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 100, right: 150, top: 1290, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ position: "absolute", left: -60, right: -60, top: -60, bottom: -60, background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 70%)" }} />
      <div style={{ position: "relative", fontFamily: fonts.body, fontWeight: 500, fontSize: 40, lineHeight: 1.35, color: colors.cream, textAlign: "center", textShadow: "0 2px 12px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.9)" }}>
        {text}
      </div>
    </div>
  );
};

export { goldText };
