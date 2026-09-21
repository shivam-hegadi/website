import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f6f3ec",
        ink: "#1d1b16",
        inklight: "#4a463c",
        line: "#dcd6c6",
        rust: "#b5502e",
        copper: "#a8763e",
        pine: "#3f5744",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },
      maxWidth: {
        prose: "68ch",
      },
      typography: () => ({}),
    },
  },
  plugins: [],
};

export default config;
