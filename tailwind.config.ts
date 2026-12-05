import type {Config} from "tailwindcss";

// Design tokens from the "Cobalt & Teal" design system (Google Stitch export).
// Difficulty and heatmap colours are CSS custom properties in src/index.css.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
const sans = ["'IBM Plex Sans'", "ui-sans-serif", "system-ui", "sans-serif"];
const display = ["'Plus Jakarta Sans'", "ui-sans-serif", "system-ui", "sans-serif"];

export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                // Cobalt toned down from the Stitch export (#1D4ED8) to a calmer blue;
                // still 5.8:1 on white, so it passes WCAG AA for text and buttons.
                primary: "#3D63B0",
                "on-primary": "#FFFFFF",
                "primary-soft": "#EEF3FA",
                "on-primary-soft": "#2A4373",
                secondary: "#0F766E",
                "on-secondary": "#FFFFFF",
                "secondary-soft": "#F0FDFA",
                "on-secondary-soft": "#115E59",
                surface: "#FFFFFF",
                "surface-subtle": "#F8FAFC",
                "surface-container": "#F1F5F9",
                "on-surface": "#0F172A",
                "on-surface-muted": "#475569",
                outline: "#CBD5E1",
                "outline-subtle": "#E2E8F0",
                easy: token("easy"),
                medium: token("medium"),
                hard: token("hard"),
            },
            fontFamily: {
                sans,
                body: sans,
                title: sans,
                label: sans,
                display,
                headline: display,
                mono: ["'0xProto Web'", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
            },
            fontSize: {
                "display-lg": ["52px", {lineHeight: "58px", letterSpacing: "-1.2px", fontWeight: "700"}],
                "display-lg-mobile": ["32px", {lineHeight: "38px", letterSpacing: "-0.6px", fontWeight: "700"}],
                "headline-lg": ["36px", {lineHeight: "42px", letterSpacing: "-0.8px", fontWeight: "700"}],
                "headline-lg-mobile": ["28px", {lineHeight: "34px", letterSpacing: "-0.4px", fontWeight: "700"}],
                "headline-md": ["24px", {lineHeight: "30px", letterSpacing: "-0.3px", fontWeight: "600"}],
                "title-lg": ["20px", {lineHeight: "28px", letterSpacing: "-0.2px", fontWeight: "600"}],
                "title-md": ["16px", {lineHeight: "24px", letterSpacing: "0px", fontWeight: "600"}],
                "body-lg": ["18px", {lineHeight: "28px", letterSpacing: "0px", fontWeight: "400"}],
                "body-md": ["15px", {lineHeight: "24px", letterSpacing: "0px", fontWeight: "400"}],
                "label-lg": ["14px", {lineHeight: "20px", letterSpacing: "0px", fontWeight: "600"}],
                "label-md": ["13px", {lineHeight: "18px", letterSpacing: "0.1px", fontWeight: "500"}],
                "mono-md": ["13px", {lineHeight: "20px", letterSpacing: "0px", fontWeight: "500"}],
                "mono-sm": ["12px", {lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "500"}],
            },
            borderRadius: {
                sm: "4px",
                DEFAULT: "8px",
                md: "8px",
                lg: "12px",
                xl: "16px",
                full: "9999px",
            },
            spacing: {
                "gutter-xs": "4px",
                "gutter-sm": "8px",
                "gutter-md": "16px",
                "gutter-lg": "24px",
                "gutter-xl": "32px",
                section: "72px",
            },
            maxWidth: {
                page: "1200px",
            },
            boxShadow: {
                lift: "0 4px 20px -4px rgba(15, 23, 42, 0.06)",
                tooltip: "0 8px 24px -8px rgba(15, 23, 42, 0.16)",
            },
            transitionDuration: {
                "state-change": "150ms",
                "surface-lift": "200ms",
            },
            transitionTimingFunction: {
                "state-change": "ease-out",
                "surface-lift": "cubic-bezier(0.2, 0, 0, 1)",
            },
        },
    },
    plugins: [],
} satisfies Config;
