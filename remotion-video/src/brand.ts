// ── CAMBIOS QUE CAMBIAN · Brand Tokens ──────────────────────────────────────
export const BRAND = {
  // Colors
  blue:      "#6B7BAE",
  blueDark:  "#4A5A8E",
  bluePale:  "#A8B4D0",
  cream:     "#F5F0D0",
  cream2:    "#EDE8C4",
  ink:       "#1E1E2E",
  ink2:      "#3A3A52",
  muted:     "#8888A4",
  bg:        "#EAE8F0",
  glass:     "rgba(255,255,255,0.72)",
  glass2:    "rgba(255,255,255,0.50)",
  border:    "rgba(107,123,174,0.22)",
  border2:   "rgba(107,123,174,0.38)",

  // Typography
  fontTitle: "'Montserrat', sans-serif",
  fontBody:  "'Nunito', sans-serif",

  // Google Fonts URL
  fontsUrl: "https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700;800&family=Montserrat:wght@400;500;600;700;800;900&display=swap",
} as const;

// Video specs – 9:16 vertical (Instagram Reels)
export const VIDEO = {
  width:  1080,
  height: 1920,
  fps:    30,
  // Scene start frames
  introStart:     0,
  hookStart:      75,
  servicesStart:  195,
  empresasStart:  465,
  ctaStart:       600,
  durationFrames: 720, // 24 s
} as const;
