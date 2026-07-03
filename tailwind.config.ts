import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand overrides
        primary: {
          DEFAULT: "#006b5f",
          brand: "#2dd4bf",
          light: "#62fae3",
          dim: "#3cddc7",
          container: "#2dd4bf",
          on: "#ffffff",
          "on-container": "#00574d",
        },
        secondary: {
          DEFAULT: "#545f73",
          navy: "#1e293b",
          container: "#d5e0f8",
          on: "#ffffff",
          "on-container": "#586377",
        },
        accent: {
          DEFAULT: "#ff6b6b",
          dark: "#ae2f34",
          container: "#ffa7a4",
          on: "#ffffff",
          "on-container": "#951c25",
        },
        surface: {
          DEFAULT: "#f9f9f9",
          dim: "#dadada",
          bright: "#f9f9f9",
          lowest: "#ffffff",
          low: "#f3f3f3",
          container: "#eeeeee",
          high: "#e8e8e8",
          highest: "#e2e2e2",
          variant: "#e2e2e2",
          tint: "#006b5f",
        },
        on: {
          surface: "#1a1c1c",
          "surface-variant": "#3c4a46",
          background: "#1a1c1c",
        },
        outline: {
          DEFAULT: "#6b7a76",
          variant: "#bacac5",
        },
        error: {
          DEFAULT: "#ba1a1a",
          container: "#ffdad6",
          on: "#ffffff",
          "on-container": "#93000a",
        },
        background: "#f9f9f9",
      },
      fontFamily: {
        sora: ["Sora", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      fontSize: {
        "headline-xl": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", fontWeight: "600" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.01em", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }],
      },
      spacing: {
        "stack-sm": "8px",
        "stack-md": "16px",
        "stack-lg": "32px",
        "section": "80px",
        "container-max": "1280px",
        "margin-desktop": "64px",
        "margin-mobile": "20px",
        "gutter": "24px",
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
      boxShadow: {
        card: "0 4px 20px 0 rgba(30,41,59,0.04)",
        modal: "0 12px 40px -4px rgba(30,41,59,0.06)",
        teal: "0 0 0 3px rgba(45,212,191,0.3)",
        "teal-lg": "0 0 24px rgba(45,212,191,0.25)",
        coral: "0 4px 16px rgba(255,107,107,0.35)",
      },
      maxWidth: {
        container: "1280px",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "blob": "blob 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        blob: {
          "0%, 100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" },
          "33%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%" },
          "66%": { borderRadius: "50% 60% 30% 60% / 30% 40% 70% 60%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
