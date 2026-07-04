import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0F141B",
        panel: "#161E27",
        panelAlt: "#1C2632",
        ink: "#ECEEF1",
        inkMuted: "#8C96A5",
        inkFaint: "#5B6472",
        amber: "#E7A13D",
        teal: "#49B8AC",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      keyframes: {
        flow: { to: { "stroke-dashoffset": "-48" } },
      },
      animation: {
        flow: "flow 2.4s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
