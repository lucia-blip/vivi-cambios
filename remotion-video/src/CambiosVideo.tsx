import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { VIDEO } from "./brand";
import { Intro } from "./scenes/Intro";
import { Hook } from "./scenes/Hook";
import { Services } from "./scenes/Services";
import { Empresas } from "./scenes/Empresas";
import { CTA } from "./scenes/CTA";

// ── SCENE TIMING ────────────────────────────────────────────────────────────
// Intro      0 – 75    (2.5 s)
// Hook      75 – 195   (4 s)
// Services 195 – 465   (9 s)
// Empresas 465 – 600   (4.5 s)
// CTA      600 – 720   (4 s)
//
// Total: 720 frames = 24 s @ 30 fps
// ────────────────────────────────────────────────────────────────────────────

export const CambiosVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#EAE8F0" }}>
      {/* Intro */}
      <Sequence from={VIDEO.introStart} durationInFrames={VIDEO.hookStart - VIDEO.introStart + 8}>
        <Intro />
      </Sequence>

      {/* Hook */}
      <Sequence from={VIDEO.hookStart} durationInFrames={VIDEO.servicesStart - VIDEO.hookStart + 12}>
        <Hook />
      </Sequence>

      {/* Services */}
      <Sequence from={VIDEO.servicesStart} durationInFrames={VIDEO.empresasStart - VIDEO.servicesStart + 10}>
        <Services />
      </Sequence>

      {/* Empresas */}
      <Sequence from={VIDEO.empresasStart} durationInFrames={VIDEO.ctaStart - VIDEO.empresasStart + 10}>
        <Empresas />
      </Sequence>

      {/* CTA */}
      <Sequence from={VIDEO.ctaStart} durationInFrames={VIDEO.durationFrames - VIDEO.ctaStart}>
        <CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
