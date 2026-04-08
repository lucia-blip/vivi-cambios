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

const SERVICES = [
  {
    icon: "🥗",
    title: "Nutrición personalizada",
    desc: "Planes alimentarios con medidas exactas, adaptados a cada persona.",
  },
  {
    icon: "🌬️",
    title: "Respiración consciente",
    desc: "Técnicas guiadas para reducir el estrés y ganar claridad mental.",
  },
  {
    icon: "💧",
    title: "Hidratación diaria",
    desc: "Seguimiento del agua para mantener energía y concentración.",
  },
  {
    icon: "🌟",
    title: "Bienestar emocional",
    desc: "Registro del estado anímico para detectar patrones y actuar.",
  },
  {
    icon: "🏃",
    title: "Movimiento libre",
    desc: "Actividades sin costo ni impacto, diseñadas para el día a día.",
  },
  {
    icon: "😴",
    title: "Calidad del sueño",
    desc: "Seguimiento del descanso para recuperar energía real.",
  },
];

const ServiceCard: React.FC<{
  icon: string;
  title: string;
  desc: string;
  frame: number;
  delay: number;
  fps: number;
}> = ({ icon, title, desc, frame, delay, fps }) => {
  const localFrame = Math.max(0, frame - delay);
  const yOffset = interpolate(localFrame, [0, 20], [60, 0], {
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(localFrame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });
  const sc = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  return (
    <div
      style={{
        transform: `translateY(${yOffset}px) scale(${0.85 + sc * 0.15})`,
        opacity,
        background: BRAND.glass,
        backdropFilter: "blur(18px)",
        border: `1.5px solid ${BRAND.border2}`,
        borderRadius: 20,
        padding: "26px 30px",
        display: "flex",
        alignItems: "flex-start",
        gap: 24,
      }}
    >
      {/* Icon badge */}
      <div
        style={{
          width: 66,
          height: 66,
          borderRadius: 16,
          background: BRAND.cream,
          border: `1.5px solid ${BRAND.border2}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 32,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      {/* Text */}
      <div style={{ flex: 1, paddingTop: 2 }}>
        <div
          style={{
            fontFamily: BRAND.fontTitle,
            fontWeight: 700,
            fontSize: 27,
            color: BRAND.ink,
            marginBottom: 6,
            letterSpacing: "0.01em",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: BRAND.fontBody,
            fontWeight: 400,
            fontSize: 22,
            color: BRAND.muted,
            lineHeight: 1.5,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
};

export const Services: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const sceneOut = interpolate(frame, [250, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [0, 22], [-40, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND.bg,
        flexDirection: "column",
        alignItems: "center",
        padding: "72px 60px 60px",
        opacity: sceneIn * sceneOut,
      }}
    >
      <GridBg />

      {/* Section label */}
      <div
        style={{
          fontFamily: BRAND.fontTitle,
          fontWeight: 700,
          fontSize: 20,
          color: BRAND.blue,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          marginBottom: 18,
          opacity: sceneIn,
        }}
      >
        — Lo que hacemos —
      </div>

      {/* Title */}
      <div
        style={{
          transform: `translateY(${titleY}px)`,
          opacity: sceneIn,
          fontFamily: BRAND.fontTitle,
          fontWeight: 900,
          fontSize: 56,
          color: BRAND.ink,
          textAlign: "center",
          lineHeight: 1.2,
          marginBottom: 48,
        }}
      >
        Un programa completo{"\n"}de bienestar real
      </div>

      {/* Cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 18,
          width: "100%",
        }}
      >
        {SERVICES.map((s, i) => (
          <ServiceCard
            key={s.title}
            icon={s.icon}
            title={s.title}
            desc={s.desc}
            frame={frame}
            delay={18 + i * 20}
            fps={fps}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
