import localFont from "next/font/local";

// Self-hosted (OFL) fonts. Files live in src/assets/fonts; licences are alongside.
// Instrument Serif: editorial display. IBM Plex Sans: body. IBM Plex Mono: labels.
export const instrumentSerif = localFont({
  src: [
    {
      path: "../assets/fonts/instrument-serif-latin-400-normal.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/instrument-serif-latin-400-italic.woff",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
});

export const plexSans = localFont({
  src: [
    {
      path: "../assets/fonts/ibm-plex-sans-latin-400-normal.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/ibm-plex-sans-latin-500-normal.woff",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-plex-sans",
  display: "swap",
});

export const plexMono = localFont({
  src: [
    {
      path: "../assets/fonts/ibm-plex-mono-latin-400-normal.woff",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});
