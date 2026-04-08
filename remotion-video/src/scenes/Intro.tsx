import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND } from "../brand";

// Heart / leaf SVG matching the app logo
const LogoIcon: React.FC<{ size: number; opacity: number; scale: number }> = ({
  size,
  opacity,
  scale,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    style={{ transform: `scale(${scale})`, opacity }}
  >
    <ellipse cx="18" cy="26" rx="9" ry="2.5" fill={BRAND.blue} opacity="0.2" />
    <path
      d="M18 30 C12 24 8 19 8 13 C8 9.5 10.5 7 13.5 7 C15.8 7 17.5 8.4 18 10 C18.5 8.4 20.2 7 22.5 7 C25.5 7 28 9.5 28 13 C28 19 24 24 18 30Z"
      fill={BRAND.blue}
      opacity="0.7"
    />
    <path
      d="M10 26 Q18 22 26 26"
      stroke={BRAND.blue}
      strokeWidth="1.4"
      fill="none"
    />
    <path
      d="M11 28 Q18 24.5 25 28"
      stroke={BRAND.blue}
      strokeWidth="0.9"
      fill="none"
      opacity="0.5"
      strokeDasharray="2,2"
    />
  </svg>
);

// Dot-grid background pattern matching the app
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
      opacity: 0.55,
    }}
  />
);

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Icon floats in
  const iconScale = spring({ frame, fps, config: { damping: 14, stiffness: 80 } });
  const iconOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

  // "VIVÍ" badge slides down
  const viviY = interpolate(frame, [12, 30], [-60, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const viviOpacity = interpolate(frame, [12, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // "CAMBIOS" fades up
  const cambiosY = interpolate(frame, [22, 40], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cambiosOpacity = interpolate(frame, [22, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Tagline fades in last
  const tagOpacity = interpolate(frame, [38, 58], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tagY = interpolate(frame, [38, 58], [24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Whole scene fades out at the end
  const sceneOpacity = interpolate(frame, [68, 75], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: BRAND.bg,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 0,
        opacity: sceneOpacity,
      }}
    >
      <GridBg />

      {/* Glow blob behind logo */}
      <div
        style={{
          position: "absolute",
          width: 460,
          height: 460,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${BRAND.bluePale}55 0%, transparent 70%)`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -58%)",
        }}
      />

      {/* Logo icon */}
      <div
        style={{
          opacity: iconOpacity,
          marginBottom: 36,
          transform: `scale(${iconScale})`,
        }}
      >
        <LogoIcon size={130} opacity={1} scale={1} />
      </div>

      {/* "VIVÍ" chip */}
      <div
        style={{
          transform: `translateY(${viviY}px)`,
          opacity: viviOpacity,
          background: BRAND.blueDark,
          color: "white",
          fontFamily: BRAND.fontTitle,
          fontWeight: 900,
          fontSize: 64,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          padding: "10px 44px",
          marginBottom: 4,
        }}
      >
        VIVÍ
      </div>

      {/* "CAMBIOS" chip */}
      <div
        style={{
          transform: `translateY(${cambiosY}px)`,
          opacity: cambiosOpacity,
          background: BRAND.cream,
          color: BRAND.blueDark,
          fontFamily: BRAND.fontBody,
          fontWeight: 800,
          fontSize: 58,
          letterSpacing: "0.06em",
          padding: "8px 44px",
        }}
      >
        CAMBIOS
      </div>

      {/* Tagline */}
      <div
        style={{
          transform: `translateY(${tagY}px)`,
          opacity: tagOpacity,
          fontFamily: BRAND.fontBody,
          fontWeight: 400,
          fontSize: 26,
          color: BRAND.muted,
          letterSpacing: "0.1em",
          textTransform: "lowercase",
          marginTop: 40,
        }}
      >
        hay cambios que cambian
      </div>
    </AbsoluteFill>
  );
};
