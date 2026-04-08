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
      opacity: 0.55,
    }}
  />
);

const LogoIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <ellipse cx="18" cy="26" rx="9" ry="2.5" fill={BRAND.blue} opacity="0.2" />
    <path
      d="M18 30 C12 24 8 19 8 13 C8 9.5 10.5 7 13.5 7 C15.8 7 17.5 8.4 18 10 C18.5 8.4 20.2 7 22.5 7 C25.5 7 28 9.5 28 13 C28 19 24 24 18 30Z"
      fill={BRAND.blue}
      opacity="0.7"
    />
    <path d="M10 26 Q18 22 26 26" stroke={BRAND.blue} strokeWidth="1.4" fill="none" />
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

// Animated pulsing ring
const PulseRing: React.FC<{ frame: number; delay: number }> = ({ frame, delay }) => {
  const localFrame = Math.max(0, frame - delay);
  const scale = 1 + interpolate(localFrame % 60, [0, 60], [0, 0.35], {});
  const opacity = interpolate(localFrame % 60, [0, 60], [0.4, 0], {});
  return (
    <div
      style={{
        position: "absolute",
        width: 220,
        height: 220,
        borderRadius: "50%",
        border: `3px solid ${BRAND.blue}`,
        transform: `scale(${scale})`,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

const PHRASES = [
  "Comer bien es un acto de amor propio.",
  "La respiración siempre está, siempre funciona.",
  "Dormir bien es el trabajo más importante.",
];

export const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneIn = interpolate(frame, [0, 22], [0, 1], {
    extrapolateRight: "clamp",
  });

  const logoScale = spring({ frame, fps, config: { damping: 13, stiffness: 75 } });

  const titleY = interpolate(frame, [10, 35], [50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subOpacity = interpolate(frame, [28, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const igOpacity = interpolate(frame, [45, 65], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const igY = interpolate(frame, [45, 65], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Rotating quote
  const quoteIndex = Math.floor(frame / 38) % PHRASES.length;
  const quoteOpacity = interpolate(frame % 38, [0, 8, 30, 38], [0, 1, 1, 0], {});

  return (
    <AbsoluteFill
      style={{
        background: BRAND.bg,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 72px",
        opacity: sceneIn,
      }}
    >
      <GridBg />

      {/* Glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${BRAND.bluePale}44 0%, transparent 70%)`,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Pulse rings */}
      {frame > 20 && (
        <div
          style={{
            position: "absolute",
            top: "38%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PulseRing frame={frame} delay={22} />
          <PulseRing frame={frame} delay={42} />
        </div>
      )}

      {/* Logo */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          opacity: sceneIn,
          marginBottom: 40,
        }}
      >
        <LogoIcon size={100} />
      </div>

      {/* Logo text */}
      <div
        style={{
          marginBottom: 50,
          opacity: sceneIn,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
        }}
      >
        <div
          style={{
            fontFamily: BRAND.fontTitle,
            fontWeight: 900,
            fontSize: 52,
            background: BRAND.blueDark,
            color: "white",
            padding: "8px 36px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          VIVÍ
        </div>
        <div
          style={{
            fontFamily: BRAND.fontBody,
            fontWeight: 800,
            fontSize: 46,
            background: BRAND.cream,
            color: BRAND.blueDark,
            padding: "6px 36px",
            letterSpacing: "0.06em",
          }}
        >
          CAMBIOS
        </div>
      </div>

      {/* CTA heading */}
      <div
        style={{
          transform: `translateY(${titleY}px)`,
          opacity: titleOpacity,
          fontFamily: BRAND.fontTitle,
          fontWeight: 900,
          fontSize: 68,
          color: BRAND.ink,
          textAlign: "center",
          lineHeight: 1.15,
          marginBottom: 24,
        }}
      >
        Trabajemos{"\n"}
        <span style={{ color: BRAND.blueDark }}>juntos</span>
      </div>

      <div
        style={{
          opacity: subOpacity,
          fontFamily: BRAND.fontBody,
          fontWeight: 400,
          fontSize: 28,
          color: BRAND.muted,
          textAlign: "center",
          lineHeight: 1.6,
          marginBottom: 64,
          maxWidth: 800,
        }}
      >
        Diseñamos programas de bienestar que cambian la vida de tu equipo — de adentro hacia afuera.
      </div>

      {/* Rotating quote */}
      <div
        style={{
          opacity: quoteOpacity,
          fontFamily: BRAND.fontBody,
          fontStyle: "italic",
          fontWeight: 300,
          fontSize: 24,
          color: BRAND.blue,
          textAlign: "center",
          marginBottom: 60,
          minHeight: 60,
        }}
      >
        "{PHRASES[quoteIndex]}"
      </div>

      {/* Instagram CTA */}
      <div
        style={{
          transform: `translateY(${igY}px)`,
          opacity: igOpacity,
          background: BRAND.blueDark,
          borderRadius: 20,
          padding: "32px 60px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: BRAND.fontBody,
            fontWeight: 700,
            fontSize: 24,
            color: BRAND.bluePale,
            letterSpacing: "0.06em",
            marginBottom: 10,
          }}
        >
          Encontranos en Instagram
        </div>
        <div
          style={{
            fontFamily: BRAND.fontTitle,
            fontWeight: 800,
            fontSize: 34,
            color: "white",
            letterSpacing: "0.02em",
          }}
        >
          @haycambiosquecambian
        </div>
      </div>
    </AbsoluteFill>
  );
};
