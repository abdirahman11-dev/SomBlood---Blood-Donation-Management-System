/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pulse: {
          50: "#FDF3F3",
          100: "#FBE4E4",
          200: "#F3BFC2",
          300: "#E6949A",
          400: "#D5636D",
          500: "#C0152F",
          600: "#A10F27",
          700: "#7A0C1E",
          800: "#560815",
          900: "#38050D",
        },
        amber: {
          400: "#F5A623",
          500: "#E2921A",
        },
        ink: {
          50: "#F7F7F6",
          100: "#EFEEED",
          200: "#DDDBD8",
          300: "#B7B4AF",
          400: "#8A8681",
          500: "#635F5B",
          600: "#454240",
          700: "#302E2C",
          800: "#201F1D",
          900: "#151413",
        },
        canvas: "#FAF9F7",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      keyframes: {
        pulseLine: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
      },
      animation: {
        drawPulse: "pulseLine 2.2s ease-out forwards",
        fadeUp: "fadeUp 0.6s ease-out forwards",
        blink: "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
