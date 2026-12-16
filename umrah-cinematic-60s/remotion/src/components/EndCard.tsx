import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { company } from "../config/company";
import { colors, fonts } from "../config/theme";
import { EightPointStar, PatternTile } from "./GeometricPattern";
import { goldText } from "./Typography";

const ChatIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.3A10 10 0 1 0 12 2z" fill="none" stroke={colors.emeraldDeep} strokeWidth="2" />
    <path d="M8.5 9.5c.5 2.5 2.5 4.5 5 5l1.2-1.2 2 .8-.4 1.8c-4.6.2-8.9-4.1-8.7-8.7l1.8-.4.8 2z" fill={colors.emeraldDeep} />
  </svg>
);

export const EndCard: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bg = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const star = interpolate(frame, [4, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const name = spring({ frame: frame - 18, fps, config: { damping: 200 } });
  const tag = spring({ frame: frame - 34, fps, config: { damping: 200 } });
  const cta = spring({ frame: frame - (compact ? 40 : 50), fps, config: { damping: 14, mass: 0.7 } });
  const pulse = 1 + Math.sin(frame / 7) * 0.015 * Math.min(1, Math.max(0, (frame - 70) / 10));
  const sweep = interpolate(frame, [20, 70], [-30, 130], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, rgba(11,61,46,0.9) 0%, rgba(6,38,28,0.985) 50%, rgba(2,8,6,1) 100%)` }} />
      <PatternTile opacity={0.07} offset={frame * 0.4} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 430, flexDirection: "column" }}>
        <div style={{ position: "relative", width: 230, height: 230, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute" }}>
            <EightPointStar size={230} strokeWidth={2.5} dash={star} rotate={frame * 0.25} />
          </div>
          {company.hasLogo ? (
            <Img src={staticFile(company.logoFile)} style={{ width: 130, height: 130, objectFit: "contain", opacity: star }} />
          ) : (
            <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 78, opacity: star, ...goldText }}>DM</div>
          )}
        </div>

        <div style={{ marginTop: 56, textAlign: "center", opacity: name, transform: `translateY(${(1 - name) * 30}px)` }}>
          <div style={{ position: "relative", fontFamily: fonts.display, fontWeight: 700, fontSize: 86, letterSpacing: 6, ...goldText }}>
            {company.name}
          </div>
          <div style={{ fontFamily: fonts.body, fontWeight: 500, fontSize: 32, letterSpacing: 14, color: colors.cream, marginTop: 8 }}>{company.nameLine2}</div>
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, transparent ${sweep - 12}%, rgba(255,245,215,0.35) ${sweep}%, transparent ${sweep + 12}%)`, mixBlendMode: "screen" }} />
        </div>

        <div style={{ marginTop: 50, display: "flex", alignItems: "center", gap: 22, opacity: tag }}>
          <div style={{ width: 80, height: 1.5, background: colors.gold }} />
          <EightPointStar size={22} strokeWidth={1.5} />
          <div style={{ width: 80, height: 1.5, background: colors.gold }} />
        </div>
        <div style={{ marginTop: 34, fontFamily: fonts.display, fontWeight: 400, fontSize: 44, color: colors.cream, textAlign: "center", maxWidth: 820, lineHeight: 1.3, opacity: tag, transform: `translateY(${(1 - tag) * 20}px)` }}>
          “{company.tagline}”
        </div>

        <div style={{ marginTop: 80, opacity: Math.min(1, cta), transform: `scale(${(0.85 + 0.15 * cta) * pulse})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "28px 44px", borderRadius: 100, background: `linear-gradient(180deg, #F3DC97 0%, ${colors.gold} 55%, ${colors.goldDeep} 100%)`, boxShadow: "0 10px 40px rgba(212,175,55,0.35)" }}>
            <ChatIcon size={46} />
            <div style={{ fontFamily: fonts.body, fontWeight: 600, fontSize: 31, letterSpacing: 1.5, color: colors.emeraldDeep }}>{company.cta}</div>
          </div>
          <div style={{ marginTop: 30, textAlign: "center", fontFamily: fonts.body, fontWeight: 500, fontSize: 38, letterSpacing: 2, color: colors.cream }}>
            WhatsApp: {company.whatsapp}
            {company.whatsapp2 ? ` / ${company.whatsapp2}` : ""}
          </div>
          <div style={{ marginTop: 14, textAlign: "center", fontFamily: fonts.body, fontWeight: 300, fontSize: 24, letterSpacing: 2, color: colors.goldSoft, opacity: 0.85 }}>
            {company.licence} · {company.website}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
