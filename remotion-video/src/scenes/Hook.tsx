import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../brand";

const GridBg: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage: `
        linear-gradient(${BRAND.border} 1px, transparent 1px),
        linear-gradient(90deg, ${BRAND.border} 1px, transparent 1px)
      `,
      backgroundSize: "54px 54px",
      opacity: 0.45,
    }}
  />
);

const Stat: React.FC<{
  value: string;
  label: string;
  frame: number;
  delay: number;
  fps: number;
}> = ({ value, label, frame, delay, fps }) => {
  const localFrame = Math.max(0, frame - delay);
  const scale = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 90 } });
  const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity,
        background: BRAND.glass,
        backdropFilter: "blur(18px)",
        border: `1.5px solid ${BRAND.border2}`,
        borderRadius: 22,
        padding: "36px 44px",
        textAlign: "center",
        flex: 1,
        minWidth: 240,
      }}
    >
      <div
        style={{
          fontFamily: BRAND.fontTitle,
          fontWeight: 900,
          fontSize: 80,
          color: BRAND.blueDark,
          lineHeight: 1,
          marginBottom: 14,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: BRAND.fontBody,
          fontWeight: 600,
          fontSize: 24,
          color: BRAND.ink2,
          lineHeight: 1.45,
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneIn = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const sceneOut = interpolate(frame, [108, 120], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const headY = interpolate(frame, [0, 22], [-50, 0], { extrapolateRight: "clamp" });
  const subY = interpolate(frame, [10, 30], [30, 0], { extrapolateRight: "clamp" });
  const subOpacity = interpolate(frame, [10, 30], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: BRAND.bg,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        padding: "0 72px",
        opacity: sceneIn * sceneOut,
      }}
    >
      <GridBg />

      {/* Accent line */}
      <div
        style={{
          width: 72,
          height: 5,
          background: BRAND.blue,
          borderRadius: 99,
          marginBottom: 40,
          opacity: sceneIn,
        }}
      />

      {/* Big question */}
      <div
        style={{
          transform: `translateY(${headY}px)`,
          opacity: sceneIn,
          fontFamily: BRAND.fontTitle,
          fontWeight: 900,
          fontSize: 72,
          color: BRAND.ink,
          textAlign: "center",
          lineHeight: 1.15,
          marginBottom: 32,
        }}
      >
        ¿Tu equipo tiene{" "}
        <span style={{ color: BRAND.blueDark }}>
          energía
        </span>{" "}
        para dar lo mejor?
      </div>

      {/* Subtitle */}
      <div
        style={{
          transform: `translateY(${subY}px)`,
          opacity: subOpacity,
          fontFamily: BRAND.fontBody,
          fontWeight: 400,
          fontSize: 30,
          color: BRAND.muted,
          textAlign: "center",
          lineHeight: 1.6,
          marginBottom: 64,
          maxWidth: 820,
        }}
      >
        El bienestar de las personas no es un extra.<br />
        Es la base de todo lo demás.
      </div>

      {/* Stats row */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 22,
          width: "100%",
        }}
      >
        <Stat
          value="77%"
          label="de los trabajadores reportan estrés crónico en el trabajo"
          frame={frame}
          delay={25}
          fps={fps}
        />
        <Stat
          value="3×"
          label="más productivos los equipos con hábitos saludables"
          frame={frame}
          delay={42}
          fps={fps}
        />
      </div>
    </AbsoluteFill>
  );
};
