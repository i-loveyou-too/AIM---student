import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        soft: "#fff0f2",
        primary: "#ff4c5b",
        secondary: "#ffe15b",
        accent: "#ff4c5b",
        text: "#171717",
        muted: "#94a3b8",
        border: "#e5e7eb",
        card: "#FFFFFF",
      },
      boxShadow: {
        soft: "0 18px 40px rgba(255, 76, 91, 0.10)",
        card: "0 2px 12px rgba(17, 24, 39, 0.05)",
      },
      backgroundImage: {
        "warm-canvas": "linear-gradient(180deg, #ffffff 0%, #fff0f2 100%)",
      },
      fontFamily: {
        sans: [
          "Noto Sans KR",
          "Apple SD Gothic Neo",
          "system-ui",
          "sans-serif",
        ],
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
