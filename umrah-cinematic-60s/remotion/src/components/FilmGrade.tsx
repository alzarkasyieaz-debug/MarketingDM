import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";

/** Gred warna: emas hangat di atas, zamrud di bayang, vinyet, dan butiran filem. */
export const FilmGrade: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(random(`g${Math.floor(frame / 2)}`) * 1000);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(212,175,55,0.16) 0%, rgba(0,0,0,0) 40%, rgba(11,61,46,0.22) 100%)", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.62) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.55) 100%)" }} />
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.07, mixBlendMode: "overlay" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Kilatan cahaya emas lembut untuk peralihan babak. */
export const LightFlash: React.FC<{ progress: number }> = ({ progress }) => {
  const o = Math.sin(Math.min(1, Math.max(0, progress)) * Math.PI) * 0.55;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        opacity: o,
        background: "radial-gradient(ellipse at 70% 30%, rgba(255,226,160,0.95) 0%, rgba(212,175,55,0.35) 35%, rgba(0,0,0,0) 70%)",
        mixBlendMode: "screen",
      }}
    />
  );
};
