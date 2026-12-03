/**
 * ARCH.WORLD CORE v1.0
 * Single Source of Truth
 *
 * Do not hardcode design values in page components.
 * Prefer these tokens or the CSS variables generated from them.
 */

export const AWCore = {
  brand: {
    name: "ARCH.WORLD",
    version: "1.0",
  },

  colors: {
    ink: "#111111",
    paper: "#ffffff",
    surface: "#f7f7f5",
    surfaceMuted: "#f1f1ee",

    line: "#deded9",
    lineStrong: "#c8c8c2",

    text: "#111111",
    textMuted: "#666666",
    textSoft: "#888888",

    accent: "#111111",
    inverse: "#ffffff",

    success: "#2f6b4f",
    warning: "#9a6a16",
    danger: "#9b3d3d",
  },

  typography: {
    fontSans: "Vazirmatn, Arial, sans-serif",
    fontDisplay: "Vazirmatn, Arial, sans-serif",

    hero: {
      size: "72px",
      weight: 600,
      lineHeight: 1.05,
    },

    h1: {
      size: "52px",
      weight: 600,
      lineHeight: 1.10,
    },

    h2: {
      size: "40px",
      weight: 600,
      lineHeight: 1.15,
    },

    h3: {
      size: "30px",
      weight: 600,
      lineHeight: 1.20,
    },

    h4: {
      size: "24px",
      weight: 600,
      lineHeight: 1.25,
    },

    largeBody: {
      size: "20px",
      weight: 400,
      lineHeight: 1.70,
    },

    body: {
      size: "16px",
      weight: 400,
      lineHeight: 1.75,
    },

    small: {
      size: "14px",
      weight: 400,
      lineHeight: 1.60,
    },

    caption: {
      size: "12px",
      weight: 500,
      lineHeight: 1.50,
    },
  },

  spacing: {
    "1": "4px",
    "2": "8px",
    "3": "12px",
    "4": "16px",
    "5": "24px",
    "6": "32px",
    "7": "48px",
    "8": "64px",
    "9": "80px",
    "10": "96px",
    "11": "128px",
  },

  radius: {
    none: "0px",
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    pill: "999px",
  },

  layout: {
    container: "1320px",
    content: "1180px",

    gridDesktop: 12,
    gridTablet: 8,
    gridMobile: 4,
  },

  images: {
    competition: "16 / 9",
    project: "4 / 3",
    portrait: "3 / 4",
    square: "1 / 1",
    hero: "16 / 9",
  },

  motion: {
    fast: "180ms",
    standard: "350ms",
    slow: "650ms",
    dramatic: "1000ms",

    easeArch: "cubic-bezier(0.22, 1, 0.36, 1)",

    cardHoverY: "-4px",
    cardHoverScale: "1.02",
    pageRevealY: "14px",
    cardStaggerY: "18px",
    staggerStep: "120ms",
  },

  breakpoints: {
    mobile: "640px",
    tablet: "768px",
    desktop: "1024px",
    wide: "1320px",
  },
} as const;

export type AWCoreType = typeof AWCore;
