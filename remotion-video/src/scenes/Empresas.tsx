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

const BENEFITS = [
  {
    icon: "⚡",
    title: "Más energía",
    desc: "Equipos con hábitos saludables rinden más y con mejor humor.",
  },
  {
    icon: "🩺",
    title: "Menos ausentismo",
    desc: "El bienestar preventivo reduce las bajas laborales significativamente.",
  },
  {
    icon: "🤝",
    title: "Mejor clima laboral",
    desc: "Personas que se sienten bien trabajan mejor juntas.",
  },
  {
    icon: "📲",
    title: "App personalizada",
    desc: "Cada colaborador accede a su plan, seguimiento y herramientas.",
  },
];

const BenefitCard: React.FC<{
  icon: string;
  title: string;
  desc: string;
  frame: number;
  delay: number;
  fps: number;
}> = ({ icon, title, desc, frame, delay, fps }) => {
  const localFrame = Math.max(0, frame - delay);
  const sc = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 90 } });
  const opacity = interpolate(localFrame, [0, 16], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        transform: `scale(${0.8 + sc * 0.2})`,
        opacity,
        background: BRAND.glass,
        backdropFilter: "blur(18px)",
        border: `1.5px solid ${BRAND.border2}`,
        borderRadius: 20,
        padding: "28px 32px",
        display: "flex",
        alignItems: "flex-start",
        gap: 22,
        flex: "1 1 calc(50% - 11px)",
        minWidth: 0,
      }}
    >
      <div
        style={{
          fontSize: 42,
          lineHeight: 1,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <div
          style={{
            fontFamily: BRAND.fontTitle,
            fontWeight: 700,
            fontSize: 28,
            color: BRAND.ink,
            marginBottom: 8,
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

export const Empresas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const sceneOut = interpolate(frame, [110, 128], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 70 },
  });

  return (
    <AbsoluteFill
      style={{
        background: BRAND.bg,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 60px",
        opacity: sceneIn * sceneOut,
      }}
    >
      <GridBg />

      {/* Dark header card */}
      <div
        style={{
          width: "100%",
          background: BRAND.blueDark,
          borderRadius: 24,
          padding: "44px 48px",
          marginBottom: 36,
          transform: `scale(${0.85 + titleScale * 0.15})`,
          opacity: sceneIn,
        }}
      >
        <div
          style={{
            fontFamily: BRAND.fontTitle,
            fontWeight: 700,
            fontSize: 20,
            color: BRAND.bluePale,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          — Para empresas —
        </div>
        <div
          style={{
            fontFamily: BRAND.fontTitle,
            fontWeight: 900,
            fontSize: 60,
            color: "white",
            lineHeight: 1.15,
            marginBottom: 22,
          }}
        >
          Programas de bienestar para tu equipo
        </div>
        <div
          style={{
            fontFamily: BRAND.fontBody,
            fontWeight: 400,
            fontSize: 26,
            color: BRAND.bluePale,
            lineHeight: 1.55,
          }}
        >
          Diseñamos y acompañamos programas de hábitos saludables adaptados a la cultura y ritmo de cada empresa.
        </div>
      </div>

      {/* Benefits grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 22,
          width: "100%",
        }}
      >
        {BENEFITS.map((b, i) => (
          <BenefitCard
            key={b.title}
            icon={b.icon}
            title={b.title}
            desc={b.desc}
            frame={frame}
            delay={20 + i * 18}
            fps={fps}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
