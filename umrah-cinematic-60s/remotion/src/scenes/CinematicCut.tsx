import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { audio, showSubtitles } from "../config/company";
import type { Cut } from "../config/types";
import { EndCard } from "../components/EndCard";
import { FilmGrade, LightFlash } from "../components/FilmGrade";
import { OrnamentFrame } from "../components/GeometricPattern";
import { MediaLayer } from "../components/MediaLayer";
import { KineticHeadline, SubtitleLine } from "../components/Typography";

const FlashAt: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  return <LightFlash progress={frame / dur} />;
};

/** Satu komponen boleh guna semula untuk versi 60s / 30s / 15s — data datang dari storyboard.ts */
export const CinematicCut: React.FC<{ cut: Cut }> = ({ cut }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = (s: number) => Math.round(s * fps);
  const endAt = f(cut.endCardAt);
  const frameOpacity = interpolate(frame, [10, 40, endAt - 10, endAt], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeOut }}>
      {cut.shots.map((s, i) => (
        <Sequence key={i} from={f(s.from)} durationInFrames={f(s.dur) + 8} layout="none">
          <AbsoluteFill>
            <MediaLayer shot={{ ...s, dur: s.dur + 8 / fps }} />
          </AbsoluteFill>
        </Sequence>
      ))}

      <FilmGrade />

      {cut.flashes.map((t, i) => (
        <Sequence key={`fl${i}`} from={f(t) - 9} durationInFrames={18}>
          <FlashAt dur={18} />
        </Sequence>
      ))}

      <OrnamentFrame opacity={frameOpacity * 0.9} />

      {cut.titles.map((t, i) => (
        <Sequence key={`t${i}`} from={f(t.from)} durationInFrames={f(t.dur)}>
          <KineticHeadline text={t.text} durFrames={f(t.dur)} />
        </Sequence>
      ))}

      {showSubtitles &&
        cut.subtitles.map((s, i) => (
          <Sequence key={`s${i}`} from={f(s.from)} durationInFrames={f(s.dur)}>
            <SubtitleLine text={s.text} durFrames={f(s.dur)} />
          </Sequence>
        ))}

      <Sequence from={endAt}>
        <EndCard compact={cut.durationSec <= 15} />
      </Sequence>

      {audio.voiceover && <Audio src={staticFile(audio.voiceover)} />}
      {audio.music && (
        <Audio
          src={staticFile(audio.music)}
          volume={(fr) => interpolate(fr, [0, 30, durationInFrames - 45, durationInFrames], [0, audio.musicVolume, audio.musicVolume, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      )}
      {audio.ambience && <Audio src={staticFile(audio.ambience)} volume={audio.ambienceVolume} />}
    </AbsoluteFill>
  );
};
