import type {Config} from "tailwindcss";

// Design tokens for the "Bento" direction: white page, slate panels, blue actions, teal metrics.
// Difficulty and heatmap colours are CSS custom properties in src/index.css.
// Contrast on white: primary 5.2:1, secondary 5.5:1, on-surface-muted 7.6:1 (all pass WCAG AA).
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
const sans = ["Inter", "ui-sans-serif", "system-ui", "sans-serif"];
const display = ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"];

export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: "#2563EB",
                // Hover and pressed state for primary actions.
                "primary-strong": "#1D4ED8",
                "on-primary": "#FFFFFF",
                "primary-soft": "#EFF6FF",
                "primary-outline": "#BFDBFE",
                "on-primary-soft": "#1E3A8A",
                secondary: "#0F766E",
                // Decorative teal (dots, markers). Too light for text: 2.5:1 on white.
                "secondary-mark": "#14B8A6",
                "on-secondary": "#FFFFFF",
                "secondary-soft": "#F0FDFA",
                "secondary-outline": "#99F6E4",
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
                "display-lg": ["54px", {lineHeight: "58px", letterSpacing: "-1.9px", fontWeight: "800"}],
                "display-lg-mobile": ["38px", {lineHeight: "42px", letterSpacing: "-1.2px", fontWeight: "800"}],
                "headline-lg": ["34px", {lineHeight: "40px", letterSpacing: "-0.85px", fontWeight: "800"}],
                "headline-lg-mobile": ["28px", {lineHeight: "34px", letterSpacing: "-0.6px", fontWeight: "800"}],
                "headline-md": ["22px", {lineHeight: "28px", letterSpacing: "-0.33px", fontWeight: "700"}],
                "metric-lg": ["34px", {lineHeight: "40px", letterSpacing: "-0.7px", fontWeight: "800"}],
                "metric-md": ["28px", {lineHeight: "32px", letterSpacing: "-0.56px", fontWeight: "800"}],
                "title-lg": ["20px", {lineHeight: "28px", letterSpacing: "-0.2px", fontWeight: "700"}],
                "title-md": ["16px", {lineHeight: "24px", letterSpacing: "0px", fontWeight: "600"}],
                "body-lg": ["18px", {lineHeight: "28px", letterSpacing: "0px", fontWeight: "400"}],
                "body-md": ["15px", {lineHeight: "24px", letterSpacing: "0px", fontWeight: "400"}],
                "label-lg": ["14px", {lineHeight: "20px", letterSpacing: "0px", fontWeight: "600"}],
                "label-md": ["13px", {lineHeight: "18px", letterSpacing: "0.1px", fontWeight: "500"}],
                "label-sm": ["12px", {lineHeight: "16px", letterSpacing: "0.1px", fontWeight: "500"}],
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
                section: "96px",
            },
            maxWidth: {
                page: "1200px",
            },
            boxShadow: {
                // Resting card: hairline plus a soft drop.
                card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.10)",
                // Hovered clickable card.
                lift: "0 2px 4px rgba(15, 23, 42, 0.04), 0 16px 32px -16px rgba(15, 23, 42, 0.18)",
                // Selected item inside a segmented control.
                segment: "0 1px 2px rgba(15, 23, 42, 0.08)",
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
