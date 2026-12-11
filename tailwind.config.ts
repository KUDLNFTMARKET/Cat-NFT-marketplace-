import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { ink: "#090b12", panel: "#141827", accent: "#a78bfa" } } }, plugins: [] };
export default config;
