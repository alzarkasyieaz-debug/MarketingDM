import React from "react";
import { AbsoluteFill } from "remotion";
import { company } from "../config/company";
import { colors, fonts } from "../config/theme";
import { FilmGrade } from "../components/FilmGrade";
import { EightPointStar, PatternTile } from "../components/GeometricPattern";
import { goldText } from "../components/Typography";

/** Thumbnail / cover 9:16. Ganti latar dengan imej AI (prompt THUMB dalam dokumen) dengan meletakkan public/ai-clips/thumbnail_bg.jpg */
export const Thumbnail: React.FC<{ bg?: string }> = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, #3a5a40 0%, ${colors.emeraldDeep} 50%, #020806 100%)` }}>
    <PatternTile opacity={0.1} />
    <FilmGrade />
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, flexDirection: "column" }}>
      <EightPointStar size={110} strokeWidth={2} />
      <div style={{ marginTop: 60, fontFamily: fonts.display, fontWeight: 700, fontSize: 104, lineHeight: 1.12, textAlign: "center", maxWidth: 900, ...goldText }}>
        APABILA ALLAH MENJEMPUT…
      </div>
      <div style={{ marginTop: 40, fontFamily: fonts.body, fontWeight: 500, fontSize: 46, color: colors.cream, textAlign: "center", maxWidth: 820, lineHeight: 1.3 }}>
        Jangan biarkan dunia menjadi alasan.
      </div>
    </AbsoluteFill>
    <div style={{ position: "absolute", bottom: 300, width: "100%", textAlign: "center", fontFamily: fonts.display, fontSize: 40, letterSpacing: 6, color: colors.goldSoft }}>
      {company.name} {company.nameLine2}
    </div>
  </AbsoluteFill>
);
