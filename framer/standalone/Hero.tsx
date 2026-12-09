// @ts-nocheck
/**
 * AURUM — standalone Framer code component.
 * Generated from framer/Hero.tsx by framer/standalone/build.mjs.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */

import { ControlType, ControlType as ControlType$1, addPropertyControls } from "framer";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
// framer/AurumTheme.ts
/**
* AURUM design tokens for the Framer component kit.
*
* This mirrors src/styles/tokens.css. Edit values here to restyle every
* component at once; individual instances can still override colours, fonts
* and max width from the Framer properties panel.
*/
const theme = {
	color: {
		background: "#080706",
		backgroundAlt: "#0e0c0b",
		surface: "#181512",
		surfaceRaised: "#1e1a17",
		border: "#28231e",
		ink: "#f9f6ec",
		muted: "#bcbbb9",
		gold: "#bfa045",
		goldHover: "#ac903e",
		goldLight: "#ebe2c5",
		onGold: "#080706",
		glow: "#725716",
		ghost: "#281e08",
		ticker: "#6e6e6e"
	},
	font: {
		display: "\"Cinzel Decorative\", \"Times New Roman\", serif",
		serif: "\"Cormorant Garamond\", Georgia, serif",
		body: "\"Manrope Variable\", \"Manrope\", \"Segoe UI\", sans-serif",
		label: "\"Anton\", \"Arial Narrow\", sans-serif"
	},
	layout: { maxWidth: 1488 }
};
// framer/kit.tsx
const themeControls = {
	accent: {
		type: ControlType$1.Color,
		title: "Accent",
		defaultValue: theme.color.gold
	},
	background: {
		type: ControlType$1.Color,
		title: "Background",
		defaultValue: theme.color.background
	},
	surface: {
		type: ControlType$1.Color,
		title: "Surface",
		defaultValue: theme.color.backgroundAlt
	},
	ink: {
		type: ControlType$1.Color,
		title: "Text",
		defaultValue: theme.color.ink
	},
	muted: {
		type: ControlType$1.Color,
		title: "Muted text",
		defaultValue: theme.color.muted
	},
	line: {
		type: ControlType$1.Color,
		title: "Hairline",
		defaultValue: theme.color.border
	},
	displayFont: {
		type: ControlType$1.Font,
		title: "Display font",
		description: "Family only — sizes stay responsive.",
		defaultValue: { fontFamily: "Cinzel Decorative" },
		controls: "basic"
	},
	bodyFont: {
		type: ControlType$1.Font,
		title: "Body font",
		description: "Family only — sizes stay responsive.",
		defaultValue: { fontFamily: "Manrope Variable" },
		controls: "basic"
	},
	serifFont: {
		type: ControlType$1.Font,
		title: "Serif font",
		description: "Names, prices and quotes.",
		defaultValue: { fontFamily: "Cormorant Garamond" },
		controls: "basic"
	},
	maxWidth: {
		type: ControlType$1.Number,
		title: "Max width",
		defaultValue: theme.layout.maxWidth,
		min: 640,
		max: 1920,
		step: 8,
		unit: "px"
	}
};
function fontFamily(value, fallback) {
	if (!value) return fallback;
	if (typeof value === "string") return value || fallback;
	return value.fontFamily || fallback;
}
function themeVars(props) {
	return {
		"--aurum-accent": props.accent || theme.color.gold,
		"--aurum-bg": props.background || theme.color.background,
		"--aurum-surface": props.surface || theme.color.backgroundAlt,
		"--aurum-surface-2": theme.color.surface,
		"--aurum-surface-3": theme.color.surfaceRaised,
		"--aurum-ink": props.ink || theme.color.ink,
		"--aurum-muted": props.muted || theme.color.muted,
		"--aurum-line": props.line || theme.color.border,
		"--aurum-display": fontFamily(props.displayFont, theme.font.display),
		"--aurum-body": fontFamily(props.bodyFont, theme.font.body),
		"--aurum-serif": fontFamily(props.serifFont, theme.font.serif),
		"--aurum-label": theme.font.label,
		"--aurum-on-gold": theme.color.onGold,
		"--aurum-ticker-ink": theme.color.ticker,
		"--aurum-glow": theme.color.glow,
		"--aurum-ghost": theme.color.ghost,
		"--aurum-gold-bright": theme.color.goldLight,
		"--aurum-cta-from": "#191307",
		"--aurum-cta-to": "#251f0f",
		"--aurum-cta-border": "#4a4537",
		"--aurum-max": `${props.maxWidth || theme.layout.maxWidth}px`,
		"--aurum-gutter": "clamp(1.5rem, 6.94cqw, 7.5rem)"
	};
}
function imageSrc(image) {
	if (!image) return void 0;
	return typeof image === "string" ? image || void 0 : image.src || void 0;
}
function imageSrcSet(image) {
	return image && typeof image !== "string" ? image.srcSet : void 0;
}
function imageAlt(image, fallback) {
	if (image && typeof image !== "string" && image.alt) return image.alt;
	return fallback;
}
let stylesInstalled = false;
function installStyles() {
	if (typeof document === "undefined" || stylesInstalled) return;
	if (document.getElementById("aurum-framer-kit")) {
		stylesInstalled = true;
		return;
	}
	const style = document.createElement("style");
	style.id = "aurum-framer-kit";
	style.textContent = AURUM_CSS;
	document.head.appendChild(style);
	stylesInstalled = true;
}
function useAurumStyles() {
	useEffect(() => {
		installStyles();
	}, []);
}
function useReducedMotion$1() {
	const [reduced, setReduced] = useState(false);
	useEffect(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const update = () => setReduced(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);
	return reduced;
}
/** Counts from zero to `target` once `active` turns true. */
function useCountUp(target, options = {}) {
	const { duration = 1.4, delay = 0, active = true } = options;
	const reduce = useReducedMotion$1();
	const [value, setValue] = useState(reduce ? target : 0);
	useEffect(() => {
		if (!active) return;
		if (reduce) {
			setValue(target);
			return;
		}
		let frame = 0;
		let startedAt = 0;
		const tick = (now) => {
			if (!startedAt) startedAt = now;
			const t = Math.min(1, (now - startedAt) / (duration * 1e3));
			const eased = 1 - Math.pow(1 - t, 3);
			setValue(Math.round(target * eased));
			if (t < 1) frame = requestAnimationFrame(tick);
		};
		const timer = window.setTimeout(() => {
			frame = requestAnimationFrame(tick);
		}, delay * 1e3);
		return () => {
			window.clearTimeout(timer);
			cancelAnimationFrame(frame);
		};
	}, [
		target,
		duration,
		delay,
		active,
		reduce
	]);
	return value;
}
function formatNumber(value) {
	return Math.round(value).toLocaleString("en-US");
}
/** A drawn dial used whenever an image property is left empty. */
function WatchDial({ label = "AURUM" }) {
	const ticks = Array.from({ length: 60 }, (_, index) => index);
	return <svg aria-hidden="true" viewBox="0 0 400 560" fill="none" className="aurum-watch-fallback" preserveAspectRatio="xMidYMid meet">
      <rect x="151" y="0" width="98" height="150" rx="10" fill="#2a2724" />
      <rect x="151" y="410" width="98" height="150" rx="10" fill="#2a2724" />
      <rect x="158" y="26" width="84" height="6" rx="3" fill="#141210" opacity="0.8" />
      <rect x="158" y="528" width="84" height="6" rx="3" fill="#141210" opacity="0.8" />
      <circle cx="200" cy="280" r="150" fill="#1b1815" />
      <circle cx="200" cy="280" r="150" stroke="var(--aurum-accent)" strokeWidth="6" />
      <circle cx="200" cy="280" r="137" stroke="var(--aurum-accent)" strokeWidth="1" opacity="0.55" />
      <circle cx="200" cy="280" r="128" fill="#0b0a09" />
      <circle cx="200" cy="280" r="128" stroke="var(--aurum-accent)" strokeWidth="0.7" opacity="0.4" />
      {ticks.map((tick) => {
		const major = tick % 5 === 0;
		return <line key={tick} x1="200" y1={major ? 164 : 170} x2="200" y2={major ? 180 : 176} stroke="var(--aurum-ink)" strokeWidth={major ? 2.2 : 1} opacity={major ? .9 : .45} transform={`rotate(${tick * 6} 200 280)`} />;
	})}
      <text x="200" y="246" textAnchor="middle" fill="var(--aurum-ink)" style={{
		fontFamily: "var(--aurum-display)",
		fontSize: 15,
		letterSpacing: "0.32em"
	}}>
        {label}
      </text>
      <text x="200" y="262" textAnchor="middle" fill="var(--aurum-accent)" style={{
		fontFamily: "var(--aurum-body)",
		fontSize: 5,
		letterSpacing: "0.36em"
	}}>
        GENÈVE
      </text>
      <g transform="rotate(304 200 280)">
        <rect x="196" y="205" width="8" height="78" rx="4" fill="var(--aurum-ink)" />
      </g>
      <g transform="rotate(54 200 280)">
        <rect x="197" y="188" width="6" height="95" rx="3" fill="var(--aurum-ink)" />
      </g>
      <g transform="rotate(102 200 280)">
        <rect x="199" y="172" width="2" height="116" fill="var(--aurum-accent)" />
      </g>
      <circle cx="200" cy="280" r="7" fill="var(--aurum-accent)" />
      <circle cx="200" cy="280" r="3" fill="var(--aurum-on-gold)" />
    </svg>;
}

const AURUM_CSS = `
.aurum-root {
  position: relative;
  width: 100%;
  container-type: inline-size;
  background: var(--aurum-bg);
  color: var(--aurum-ink);
  font-family: var(--aurum-body);
  font-size: 16px;
  line-height: 1.5;
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.aurum-root *, .aurum-root *::before, .aurum-root *::after { box-sizing: border-box; }
.aurum-root img { display: block; max-width: 100%; }
.aurum-root :where(a) { color: inherit; }
.aurum-root :where(p, h1, h2, h3, ul, ol, dl, dd, blockquote, figure) { margin: 0; }
.aurum-root :where(ul, ol) { padding: 0; list-style: none; }
.aurum-root :where(button, input, select, textarea) { font: inherit; }

.aurum-container {
  width: 100%;
  max-width: calc(var(--aurum-max) + var(--aurum-gutter) * 2);
  margin-inline: auto;
  padding-inline: var(--aurum-gutter);
}

.aurum-eyebrow {
  display: flex;
  align-items: center;
  gap: clamp(0.75rem, 1.2cqw, 1.25rem);
  font-size: clamp(0.625rem, 0.78cqw, 0.8125rem);
  font-weight: 500;
  letter-spacing: 0.26em;
  line-height: 1.4;
  text-transform: uppercase;
  color: var(--aurum-accent);
}
.aurum-eyebrow::before {
  content: '';
  display: block;
  flex: none;
  width: clamp(2rem, 4cqw, 2.75rem);
  height: 1px;
  background: currentColor;
}
.aurum-eyebrow--plain { gap: 0; }
.aurum-eyebrow--plain::before { display: none; }

.aurum-arrow { width: 1rem; height: 1rem; flex: none; }

.aurum-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 3.5rem;
  padding: 0 1.75rem;
  border: 1px solid transparent;
  background: transparent;
  color: var(--aurum-ink);
  font-family: var(--aurum-body);
  font-size: clamp(0.625rem, 0.82cqw, 0.6875rem);
  font-weight: 500;
  letter-spacing: 0.22em;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  cursor: pointer;
  overflow: hidden;
  transition: color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease, font-weight 0.3s ease;
}
.aurum-btn:hover, .aurum-btn:focus-visible { font-weight: 700; }
.aurum-btn:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 3px; }
.aurum-btn--gold {
  background: var(--aurum-accent);
  color: var(--aurum-on-gold);
  border-radius: 1.75rem 0 2.25rem 0 / 1.75rem 0 2.5rem 0;
}
.aurum-btn--gold:hover { background: color-mix(in srgb, var(--aurum-accent) 86%, #000); }
.aurum-btn--ghost { border-color: color-mix(in srgb, var(--aurum-accent) 55%, transparent); color: var(--aurum-accent); }
.aurum-btn--ghost:hover { background: var(--aurum-accent); color: var(--aurum-on-gold); }
.aurum-btn--bare { border-color: var(--aurum-line); color: var(--aurum-muted); }
.aurum-btn--bare:hover { border-color: color-mix(in srgb, var(--aurum-accent) 50%, transparent); color: var(--aurum-ink); }
.aurum-btn--hero {
  width: 100%;
  max-width: 41.4375rem;
  height: 4.6875rem;
  border-color: var(--aurum-cta-border);
  background: linear-gradient(90deg, var(--aurum-cta-from), var(--aurum-cta-to));
  border-radius: 2.875rem 0 3.9375rem 0 / 2.875rem 0 4.625rem 0;
}
.aurum-btn--hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--aurum-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.aurum-btn--hero:hover::before { transform: scaleX(1); }
.aurum-btn--hero:hover { color: var(--aurum-on-gold); }
.aurum-btn--hero > * { position: relative; z-index: 1; }

.aurum-link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.75rem;
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-decoration: none;
  text-transform: uppercase;
  color: var(--aurum-muted);
  transition: color 0.3s ease, font-weight 0.3s ease;
}
.aurum-link::before { content: ''; width: 2rem; height: 1px; background: var(--aurum-accent); }
.aurum-link:hover, .aurum-link:focus-visible { color: var(--aurum-accent); font-weight: 700; }
.aurum-link:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 4px; }

/* --- Cards ---------------------------------------------------------------- */
.aurum-card {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  border: 1px solid var(--aurum-line);
  background: var(--aurum-surface);
  color: inherit;
  text-decoration: none;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.5s ease;
}
.aurum-card:hover { transform: translateY(-8px); border-color: var(--aurum-accent); }
.aurum-card:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 4px; }
.aurum-card__media { position: relative; overflow: hidden; background: var(--aurum-surface-2); }
.aurum-card__media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
.aurum-card:hover .aurum-card__media img { transform: scale(1.05); }
.aurum-card__badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 2;
  padding: 0.3rem 0.55rem;
  background: var(--aurum-accent);
  color: var(--aurum-on-gold);
  font-size: 0.5625rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.aurum-card__body { display: flex; flex: 1; flex-direction: column; padding: clamp(1.25rem, 2.2cqw, 2rem); }
.aurum-card__brand { font-size: 0.5625rem; letter-spacing: 0.26em; text-transform: uppercase; color: var(--aurum-accent); }
.aurum-card__name { margin-top: 0.5rem; font-family: var(--aurum-serif); font-size: clamp(1.25rem, 1.55cqw, 1.5rem); font-weight: 500; line-height: 1.12; letter-spacing: 0.07em; color: var(--aurum-ink); }
.aurum-card__meta { margin-top: 0.55rem; font-size: 0.625rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-card__material { margin-top: 0.25rem; font-size: 0.5625rem; letter-spacing: 0.16em; text-transform: uppercase; color: color-mix(in srgb, var(--aurum-muted) 78%, transparent); }
.aurum-card__price { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.35rem 0.75rem; margin-top: 0.9rem; font-family: var(--aurum-serif); font-size: clamp(1.25rem, 1.5cqw, 1.5rem); font-weight: 500; line-height: 1; letter-spacing: 0.05em; color: var(--aurum-accent); }
.aurum-card__was { font-family: var(--aurum-body); font-size: 0.6875rem; font-weight: 400; letter-spacing: 0.08em; text-decoration: line-through; color: color-mix(in srgb, var(--aurum-muted) 60%, transparent); }
.aurum-card__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  height: 3rem;
  margin-top: auto;
  padding-top: 0;
  border: 1px solid color-mix(in srgb, var(--aurum-accent) 55%, transparent);
  color: var(--aurum-accent);
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  transition: color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease, font-weight 0.3s ease;
}
.aurum-card:hover .aurum-card__cta { background: var(--aurum-accent); border-color: var(--aurum-accent); color: var(--aurum-on-gold); font-weight: 700; }
.aurum-card__numberspacer { height: clamp(4.5rem, 7cqw, 7.5rem); display: flex; align-items: flex-start; padding: clamp(0.9rem, 1.4cqw, 1.5rem) clamp(1.25rem, 2.2cqw, 2rem) 0; }
.aurum-card__number { font-family: var(--aurum-display); font-size: clamp(3rem, 4.6cqw, 5.25rem); font-weight: 700; line-height: 1; color: var(--aurum-line); transition: color 0.5s ease; }
.aurum-card:hover .aurum-card__number { color: color-mix(in srgb, var(--aurum-accent) 22%, transparent); }

/* --- Media fallbacks ------------------------------------------------------ */
.aurum-plate {
  position: relative;
  display: flex;
  width: 100%;
  height: 100%;
  min-height: 14rem;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 0.75rem;
  background: radial-gradient(circle at 50% 42%, #1c1712, var(--aurum-bg) 70%);
  color: var(--aurum-accent);
}
.aurum-plate::after { content: ''; position: absolute; inset: 1rem; border: 1px solid color-mix(in srgb, var(--aurum-accent) 22%, transparent); }
.aurum-plate__mark { display: block; opacity: 0.9; }
.aurum-plate__name { font-family: var(--aurum-display); font-size: 0.6875rem; letter-spacing: 0.4em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-watch-fallback { width: 100%; height: 100%; display: block; }

/* --- Rail ----------------------------------------------------------------- */
.aurum-rail-wrap { position: relative; }
.aurum-rail {
  display: flex;
  gap: clamp(1.25rem, 3.2cqw, 3.5rem);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding-block: 0.5rem 0.25rem;
}
.aurum-rail::-webkit-scrollbar { display: none; }
.aurum-rail > * { flex: 0 0 clamp(17rem, 25cqw, 26.25rem); scroll-snap-align: start; }
@container (max-width: 560px) {
  .aurum-rail > * { flex-basis: 78cqw; }
  .aurum-rail { gap: 1.25rem; }
}
.aurum-rail__progress { position: relative; height: 1px; margin-top: clamp(2rem, 2.8cqw, 3rem); background: var(--aurum-line); }
.aurum-rail__progress span { position: absolute; inset-block: 0; left: 0; background: var(--aurum-accent); transition: width 0.15s linear, transform 0.15s linear; }
.aurum-rail__arrows { display: flex; gap: 0.5rem; }
.aurum-rail__arrow { display: flex; width: 2.75rem; height: 2.75rem; align-items: center; justify-content: center; border: 1px solid var(--aurum-line); background: transparent; color: var(--aurum-muted); cursor: pointer; transition: color 0.3s ease, border-color 0.3s ease; }
.aurum-rail__arrow:hover { color: var(--aurum-accent); border-color: var(--aurum-accent); }
.aurum-rail__arrow:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 2px; }
.aurum-rail__arrow--prev svg { transform: rotate(180deg); }

/* --- Hero ----------------------------------------------------------------- */
.aurum-hero { position: relative; overflow: hidden; background: var(--aurum-bg); }
.aurum-hero__inner { position: relative; padding-block: clamp(2.5rem, 3.7cqw, 4rem); }
.aurum-hero__grid { position: relative; display: grid; gap: clamp(3rem, 6cqw, 5rem); align-items: start; }
@container (min-width: 880px) {
  .aurum-hero__grid { grid-template-columns: minmax(0, 45%) minmax(0, 55%); gap: 0; }
}
.aurum-hero__copy { position: relative; z-index: 2; max-width: 41.5rem; }
.aurum-hero__title { margin-top: 1.7rem; font-family: var(--aurum-display); font-weight: 400; line-height: 0.95; color: var(--aurum-ink); }
.aurum-hero__line { display: block; overflow: hidden; }
.aurum-hero__line--solid { font-size: clamp(2.5rem, 6.58cqw, 7.1rem); letter-spacing: 0.06em; }
.aurum-hero__line--outline {
  position: relative;
  top: -0.15rem;
  font-size: clamp(3.25rem, 7.93cqw, 8.56rem);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: transparent;
  -webkit-text-stroke: 0.015em var(--aurum-accent);
}
.aurum-hero__body { margin-top: 0.5rem; max-width: 42rem; font-size: clamp(1rem, 1.25cqw, 1.35rem); line-height: 1.85; color: var(--aurum-muted); }
.aurum-hero__cta { margin-top: clamp(2rem, 3.7cqw, 4rem); }
.aurum-hero__ghost {
  position: absolute;
  top: 8%;
  left: 26%;
  z-index: 0;
  display: none;
  transform: scaleX(0.655);
  transform-origin: top left;
  font-family: var(--aurum-label);
  font-size: 32cqw;
  line-height: 0.82;
  letter-spacing: 0.049em;
  color: transparent;
  -webkit-text-stroke: 1.2px var(--aurum-ghost);
  pointer-events: none;
  user-select: none;
}
@container (min-width: 880px) { .aurum-hero__ghost { display: block; } }
.aurum-hero__watch { position: relative; z-index: 1; width: min(76%, 24rem); margin-inline: auto; }
@container (min-width: 880px) { .aurum-hero__watch { width: 56.4%; margin-inline: auto 1.9%; } }
.aurum-hero__float { position: relative; animation: aurum-float 6s ease-in-out infinite; will-change: transform; }
.aurum-hero__watch img, .aurum-hero__watch svg { display: block; width: 100%; height: auto; }
.aurum-hero__fade { position: absolute; inset-inline: 0; bottom: 0; height: 30%; background: linear-gradient(to top, var(--aurum-bg) 14%, color-mix(in srgb, var(--aurum-bg) 82%, transparent) 58%, transparent); pointer-events: none; }
.aurum-hero__price { margin-top: clamp(2.5rem, 3.7cqw, 4rem); text-align: center; }
.aurum-hero__price-label { font-family: var(--aurum-serif); font-size: clamp(0.875rem, 0.95cqw, 1.0625rem); letter-spacing: 0.05em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-hero__price-value { margin-top: 0.15rem; font-family: var(--aurum-serif); font-size: clamp(1.75rem, 2.43cqw, 2.625rem); line-height: 1; letter-spacing: 0.01em; color: var(--aurum-accent); }
@keyframes aurum-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

/* --- Ticker --------------------------------------------------------------- */
.aurum-ticker { overflow: hidden; border-block: 1px solid var(--aurum-line); background: var(--aurum-surface); }
.aurum-ticker__viewport {
  display: flex;
  align-items: center;
  min-height: clamp(4.5rem, 8.4cqw, 9.1rem);
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, #000 1%, #000 99%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, #000 1%, #000 99%, transparent);
}
.aurum-ticker__track { display: flex; width: max-content; align-items: center; animation: aurum-marquee var(--aurum-speed, 40s) linear infinite; }
.aurum-ticker:hover .aurum-ticker__track { animation-play-state: paused; }
.aurum-ticker__group { display: flex; align-items: center; gap: clamp(2.5rem, 7.3cqw, 7.9rem); padding-right: clamp(2.5rem, 7.3cqw, 7.9rem); }
.aurum-ticker__item { display: flex; align-items: center; gap: clamp(2.5rem, 7.3cqw, 7.9rem); white-space: nowrap; font-family: var(--aurum-label); font-size: clamp(0.875rem, 1.35cqw, 1.46rem); font-weight: 400; letter-spacing: 0.12em; text-transform: uppercase; color: var(--aurum-ticker-ink); }
.aurum-ticker__glyph { width: clamp(1rem, 1.3cqw, 1.4rem); height: auto; color: var(--aurum-accent); opacity: 0.8; flex: none; }
@keyframes aurum-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* --- Craftsmanship -------------------------------------------------------- */
.aurum-craft { overflow: hidden; background: var(--aurum-bg); }
.aurum-craft__inner { display: grid; }
@container (min-width: 900px) { .aurum-craft__inner { grid-template-columns: 1fr 1fr; } }
.aurum-craft--solo .aurum-craft__inner { grid-template-columns: 1fr; }
.aurum-craft__panel { position: relative; padding: clamp(3.5rem, 8.4cqw, 9rem) clamp(1.5rem, 6.94cqw, 7.5rem); background: var(--aurum-accent); color: var(--aurum-on-gold); }
.aurum-craft__title { margin: 0; font-family: var(--aurum-serif); font-size: clamp(2.75rem, 5cqw, 5.4rem); font-weight: 500; line-height: 1.06; letter-spacing: 0.01em; }
.aurum-craft__title em { font-style: italic; }
.aurum-craft__body { margin-top: clamp(2rem, 3.5cqw, 3.5rem); max-width: 35rem; font-size: clamp(0.9375rem, 1.05cqw, 1.125rem); line-height: 1.95; color: color-mix(in srgb, var(--aurum-on-gold) 86%, transparent); }
.aurum-craft__count { font-family: var(--aurum-serif); font-size: 1.18em; font-style: italic; letter-spacing: 0.02em; }
.aurum-craft__cta { margin-top: clamp(2.25rem, 4.4cqw, 4.5rem); }
.aurum-craft__btn { width: 100%; max-width: 34rem; border-color: color-mix(in srgb, var(--aurum-on-gold) 22%, transparent); background: linear-gradient(90deg, var(--aurum-bg) 56%, color-mix(in srgb, var(--aurum-accent) 22%, var(--aurum-bg)) 100%); color: var(--aurum-accent); }
.aurum-craft__btn::before { content: ''; position: absolute; inset-block: 0; right: 0; width: 50%; background: color-mix(in srgb, var(--aurum-accent) 14%, transparent); transform: translateX(100%); transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
.aurum-craft__btn:hover::before { transform: translateX(0); }
.aurum-craft__btn:hover { color: var(--aurum-accent); background: linear-gradient(90deg, var(--aurum-bg) 56%, color-mix(in srgb, var(--aurum-accent) 22%, var(--aurum-bg)) 100%); }
.aurum-craft__btn > * { position: relative; z-index: 1; }
.aurum-craft__dial {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: clamp(24rem, 50cqw, 54rem);
  overflow: hidden;
  background: radial-gradient(circle at 50% 46%, color-mix(in srgb, var(--aurum-glow) 20%, transparent), transparent 62%), var(--aurum-bg);
}
.aurum-craft__dial svg { width: min(76%, 30rem); height: auto; }

/* --- Technical ------------------------------------------------------------ */
.aurum-stats { display: grid; grid-template-columns: 1fr; gap: 1px; border: 1px solid var(--aurum-line); background: var(--aurum-line); }
@container (min-width: 620px) { .aurum-stats { grid-template-columns: 1fr 1fr; } }
@container (min-width: 1040px) { .aurum-stats { grid-template-columns: repeat(4, 1fr); } }
.aurum-stat { position: relative; padding: clamp(2rem, 3cqw, 3rem) clamp(1.25rem, 2.8cqw, 3rem); background: var(--aurum-bg); transition: background-color 0.4s ease; }
.aurum-stat:hover { background: var(--aurum-surface-3); }
.aurum-stat::before { content: ''; position: absolute; inset-block: 0; left: 0; width: 1px; background: var(--aurum-accent); opacity: 0; transition: opacity 0.3s ease; }
.aurum-stat:hover::before { opacity: 1; }
.aurum-stat__top { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; }
.aurum-stat__label { font-size: 0.6875rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-stat__value { margin-top: clamp(1rem, 1.8cqw, 1.6rem); font-family: var(--aurum-serif); font-size: clamp(3rem, 3.6cqw, 4rem); font-weight: 500; line-height: 1; letter-spacing: 0.03em; color: var(--aurum-accent); }
.aurum-stat__unit { margin-left: 0.25rem; font-family: var(--aurum-body); font-size: clamp(0.75rem, 0.9cqw, 0.9375rem); font-weight: 400; letter-spacing: 0.08em; color: var(--aurum-muted); }
.aurum-stat__copy { margin-top: clamp(1.5rem, 2.4cqw, 2.25rem); max-width: 24ch; font-size: clamp(0.8125rem, 0.95cqw, 0.9375rem); line-height: 1.7; color: var(--aurum-muted); }
.aurum-visual { position: relative; display: flex; width: 2.25rem; height: 2.25rem; flex: none; align-items: center; justify-content: center; color: var(--aurum-accent); }
.aurum-visual--power { align-items: center; }
.aurum-visual__bar { position: relative; width: 100%; height: 3px; background: var(--aurum-line); }
.aurum-visual__fill { position: absolute; inset-block: 0; left: 0; width: 72%; background: currentColor; }
.aurum-visual__tick { position: absolute; top: 50%; left: 72%; width: 1px; height: 8px; background: currentColor; transform: translateY(-50%); }
.aurum-gear { position: absolute; }
.aurum-gear--a { top: 0; left: 0; width: 1.5rem; height: 1.5rem; animation: aurum-spin 16s linear infinite; }
.aurum-gear--b { right: 0; bottom: 0; width: 1rem; height: 1rem; animation: aurum-spin 10s linear infinite reverse; opacity: 0.65; }
@keyframes aurum-spin { to { transform: rotate(360deg); } }
.aurum-ripple { position: absolute; width: 1rem; height: 1rem; border: 1px solid currentColor; border-radius: 50%; animation: aurum-ripple 3.2s ease-out infinite; }
.aurum-ripple:nth-child(2) { animation-delay: 1.05s; }
.aurum-ripple:nth-child(3) { animation-delay: 2.1s; }
.aurum-visual__dot { width: 0.5rem; height: 0.5rem; border-radius: 50%; background: currentColor; }
@keyframes aurum-ripple { 0% { transform: scale(0.55); opacity: 0.55; } 100% { transform: scale(1.9); opacity: 0; } }
.aurum-balance { position: relative; width: 1px; height: 1.6rem; background: currentColor; animation: aurum-balance 2.4s ease-in-out infinite; transform-origin: 50% 0; }
.aurum-balance::after { content: ''; position: absolute; bottom: 0; left: 50%; width: 1.5rem; height: 1.5rem; border: 1px solid currentColor; border-radius: 50%; transform: translate(-50%, 50%); }
.aurum-balance__pin { position: absolute; top: 0; left: 50%; width: 0.25rem; height: 0.25rem; border-radius: 50%; border: 1px solid currentColor; background: var(--aurum-bg); transform: translate(-50%, -50%); }
@keyframes aurum-balance { 0%, 100% { transform: rotate(16deg); } 50% { transform: rotate(-16deg); } }

/* --- Quote ---------------------------------------------------------------- */
.aurum-quote { overflow: hidden; border-top: 1px solid var(--aurum-line); background: var(--aurum-bg); padding-block: clamp(5rem, 8cqw, 9rem); }
.aurum-quote__inner { display: flex; max-width: 66rem; margin-inline: auto; flex-direction: column; align-items: center; text-align: center; }
.aurum-quote__glyph { display: block; font-family: var(--aurum-serif); font-size: clamp(5rem, 9cqw, 9rem); line-height: 0.45; color: var(--aurum-line); user-select: none; }
.aurum-quote__text { max-width: 66rem; margin-top: clamp(1.5rem, 3cqw, 3rem); font-family: var(--aurum-serif); font-size: clamp(1.6rem, 2.9cqw, 3rem); font-weight: 400; font-style: italic; line-height: 1.5; color: var(--aurum-ink); text-wrap: balance; }
.aurum-quote__word { opacity: 0.2; transition: opacity 0.55s ease; }
.aurum-quote__text[data-visible='true'] .aurum-quote__word { opacity: 1; }
.aurum-quote__footer { display: flex; align-items: center; justify-content: center; gap: 0.75rem 1rem; margin-top: clamp(2rem, 3.5cqw, 3.5rem); font-size: clamp(0.5625rem, 0.7cqw, 0.75rem); letter-spacing: 0.26em; text-transform: uppercase; color: var(--aurum-accent); }
.aurum-quote__footer::before, .aurum-quote__footer::after { content: ''; display: block; width: 2.5rem; height: 1px; background: currentColor; }
.aurum-quote__cite { font-style: normal; white-space: nowrap; }

/* --- Header --------------------------------------------------------------- */
.aurum-header { position: relative; z-index: 30; width: 100%; border-bottom: 1px solid var(--aurum-line); background: var(--aurum-bg); }
.aurum-header--sticky { position: sticky; top: 0; }
.aurum-header__inner { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; min-height: clamp(4.5rem, 6.9cqw, 7.5rem); }
.aurum-header__brand { display: flex; align-items: center; gap: 0.75rem; color: var(--aurum-accent); text-decoration: none; }
.aurum-header__wordmark { font-family: var(--aurum-body); font-size: clamp(1.25rem, 1.9cqw, 2rem); font-weight: 300; letter-spacing: 0.24em; color: var(--aurum-accent); }
.aurum-header__nav { display: none; align-items: center; gap: clamp(1.25rem, 2.6cqw, 2.75rem); }
@container (min-width: 900px) {
  .aurum-header__nav { display: flex; }
  .aurum-header__toggle { display: none; }
}
.aurum-header__link { position: relative; display: inline-flex; align-items: center; min-height: 2.75rem; font-size: clamp(0.625rem, 0.72cqw, 0.72rem); font-weight: 500; letter-spacing: 0.18em; text-decoration: none; text-transform: uppercase; color: var(--aurum-muted); transition: color 0.3s ease, font-weight 0.3s ease; }
.aurum-header__link:hover, .aurum-header__link[aria-current='page'] { color: var(--aurum-accent); font-weight: 700; }
.aurum-header__link:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 4px; }
.aurum-header__toggle { display: flex; width: 2.75rem; height: 2.75rem; align-items: center; justify-content: center; border: 1px solid var(--aurum-line); background: transparent; color: var(--aurum-ink); cursor: pointer; }
.aurum-header__toggle:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 2px; }
.aurum-header__panel { display: flex; flex-direction: column; border-top: 1px solid var(--aurum-line); padding: 0.5rem var(--aurum-gutter) 1.25rem; }
.aurum-header__panel .aurum-header__link { min-height: 3rem; border-bottom: 1px solid var(--aurum-line); }
.aurum-header__panel .aurum-header__link:last-child { border-bottom: 0; }

/* --- Footer --------------------------------------------------------------- */
.aurum-footer { border-top: 1px solid var(--aurum-line); background: var(--aurum-surface); padding-block: clamp(3.5rem, 6cqw, 6rem) 2rem; }
.aurum-footer__grid { display: grid; grid-template-columns: 1fr; gap: clamp(2.5rem, 4cqw, 4rem); }
@container (min-width: 720px) { .aurum-footer__grid { grid-template-columns: 1fr 1fr; } }
@container (min-width: 1020px) { .aurum-footer__grid { grid-template-columns: 1.35fr 1fr 1fr 1fr; } }
.aurum-footer__brand { display: inline-flex; flex-direction: column; align-items: flex-start; color: var(--aurum-accent); text-decoration: none; }
.aurum-footer__mark { color: var(--aurum-accent); }
.aurum-footer__wordmark { margin-top: 0.75rem; font-size: clamp(1.5rem, 2.2cqw, 2.5rem); font-weight: 300; letter-spacing: 0.22em; color: var(--aurum-accent); }
.aurum-footer__tagline { margin-top: 1.5rem; font-family: var(--aurum-serif); font-size: clamp(1rem, 1.2cqw, 1.25rem); font-style: italic; line-height: 1.6; color: var(--aurum-muted); }
.aurum-footer__title { font-family: var(--aurum-serif); font-size: clamp(1.125rem, 1.3cqw, 1.375rem); font-weight: 500; letter-spacing: 0.08em; color: var(--aurum-accent); }
.aurum-footer__links { margin-top: clamp(1rem, 1.6cqw, 1.5rem); display: flex; flex-direction: column; }
.aurum-footer__links a { display: inline-flex; min-height: 2.75rem; align-items: center; font-size: clamp(0.875rem, 1cqw, 1rem); text-decoration: none; color: var(--aurum-muted); transition: color 0.3s ease; }
.aurum-footer__links a:hover { color: var(--aurum-accent); }
.aurum-footer__bottom { display: flex; flex-direction: column; gap: 1rem; margin-top: clamp(2.5rem, 4cqw, 4rem); border-top: 1px solid var(--aurum-line); padding-top: 1.5rem; font-size: 0.8125rem; color: var(--aurum-muted); }
@container (min-width: 640px) { .aurum-footer__bottom { flex-direction: row; align-items: center; justify-content: space-between; } }

/* --- Product page --------------------------------------------------------- */
.aurum-product { overflow: hidden; background: var(--aurum-bg); padding-block: clamp(2rem, 4cqw, 4rem) clamp(4rem, 7cqw, 7rem); }
.aurum-product__crumb { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 0.75rem; font-size: 0.5625rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-product__crumb a { display: inline-flex; min-height: 2.75rem; align-items: center; text-decoration: none; color: var(--aurum-muted); transition: color 0.3s ease; }
.aurum-product__crumb a:hover { color: var(--aurum-accent); }
.aurum-product__crumb span { color: var(--aurum-line); }
.aurum-product__grid { display: grid; gap: clamp(2.5rem, 4.5cqw, 5rem); margin-top: clamp(2rem, 3.4cqw, 3.75rem); }
@container (min-width: 980px) { .aurum-product__grid { grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); align-items: start; } }
.aurum-gallery { display: grid; gap: 1.25rem; }
@container (min-width: 980px) { .aurum-gallery { grid-template-columns: 5.5rem minmax(0, 1fr); } }
.aurum-gallery__rail { display: flex; gap: 0.75rem; overflow-x: auto; scrollbar-width: none; }
.aurum-gallery__rail::-webkit-scrollbar { display: none; }
@container (min-width: 980px) { .aurum-gallery__rail { flex-direction: column; overflow: visible; } }
.aurum-gallery__thumb { position: relative; display: block; flex: 0 0 4.5rem; width: 4.5rem; aspect-ratio: 4 / 5; padding: 0; overflow: hidden; border: 1px solid var(--aurum-line); background: var(--aurum-surface-2); cursor: pointer; transition: border-color 0.3s ease, opacity 0.3s ease; opacity: 0.7; }
.aurum-gallery__thumb[data-active='true'] { border-color: var(--aurum-accent); opacity: 1; }
.aurum-gallery__thumb:hover { opacity: 1; }
.aurum-gallery__thumb:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 2px; }
.aurum-gallery__thumb img { width: 100%; height: 100%; object-fit: cover; }
.aurum-gallery__main { position: relative; aspect-ratio: 4 / 5; overflow: hidden; border: 1px solid var(--aurum-line); background: var(--aurum-surface-2); }
.aurum-gallery__main img { width: 100%; height: 100%; object-fit: cover; }
.aurum-gallery__label { position: absolute; left: 1rem; bottom: 1rem; padding: 0.35rem 0.55rem; background: color-mix(in srgb, var(--aurum-bg) 82%, transparent); backdrop-filter: blur(6px); font-size: 0.5625rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-product__eyebrow { display: flex; align-items: center; gap: 1rem; font-size: 0.6875rem; letter-spacing: 0.26em; text-transform: uppercase; color: var(--aurum-accent); }
.aurum-product__eyebrow::before { content: ''; width: 2.5rem; height: 1px; background: currentColor; }
.aurum-product__name { margin-top: clamp(1rem, 1.6cqw, 1.5rem); font-family: var(--aurum-serif); font-size: clamp(2.5rem, 4.4cqw, 4.25rem); font-weight: 500; line-height: 1.02; letter-spacing: 0.04em; color: var(--aurum-ink); }
.aurum-product__tagline { margin-top: 0.75rem; font-family: var(--aurum-serif); font-size: clamp(1.125rem, 1.5cqw, 1.5rem); font-style: italic; line-height: 1.4; color: var(--aurum-muted); }
.aurum-product__meta { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.75rem 1.5rem; margin-top: clamp(1.25rem, 2cqw, 1.75rem); border-block: 1px solid var(--aurum-line); padding-block: 1rem; }
.aurum-product__ref { font-size: 0.75rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-product__price { font-family: var(--aurum-serif); font-size: clamp(1.75rem, 2.6cqw, 2.75rem); line-height: 1; letter-spacing: 0.04em; color: var(--aurum-accent); }
.aurum-offer { margin-top: 1rem; border: 1px solid color-mix(in srgb, var(--aurum-accent) 40%, transparent); padding: 1rem 1.25rem; }
.aurum-offer__top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.5rem 1rem; }
.aurum-offer__label { font-size: 0.5625rem; letter-spacing: 0.26em; text-transform: uppercase; color: var(--aurum-accent); }
.aurum-offer__price { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.5rem 0.75rem; font-family: var(--aurum-serif); font-size: 1.375rem; color: var(--aurum-ink); }
.aurum-offer__was { font-family: var(--aurum-body); font-size: 0.75rem; text-decoration: line-through; color: color-mix(in srgb, var(--aurum-muted) 60%, transparent); }
.aurum-offer__foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.35rem 1rem; margin-top: 0.5rem; font-size: 0.5625rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-product__desc { margin-top: clamp(1.25rem, 2cqw, 1.75rem); max-width: 46ch; font-size: clamp(0.9375rem, 1.05cqw, 1.0625rem); line-height: 1.8; color: var(--aurum-muted); }
.aurum-product__highlights { display: flex; flex-direction: column; gap: 0.75rem; margin-top: clamp(1.5rem, 2.4cqw, 2rem); }
.aurum-product__highlight { display: flex; align-items: flex-start; gap: 0.75rem; font-size: 0.875rem; line-height: 1.6; color: var(--aurum-ink); }
.aurum-product__highlight::before { content: ''; width: 0.375rem; height: 0.375rem; margin-top: 0.45rem; flex: none; background: var(--aurum-accent); transform: rotate(45deg); }
.aurum-product__actions { display: flex; flex-direction: column; gap: 0.75rem; margin-top: clamp(2rem, 3cqw, 2.75rem); }
.aurum-product__actions-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
.aurum-product__note { margin-top: 1rem; font-size: 0.5625rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-product__accordions { margin-top: clamp(2rem, 3cqw, 3rem); border-top: 1px solid var(--aurum-line); }
.aurum-accordion { border-bottom: 1px solid var(--aurum-line); }
.aurum-accordion summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.75rem; cursor: pointer; font-size: 0.6875rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--aurum-ink); list-style: none; }
.aurum-accordion summary::-webkit-details-marker { display: none; }
.aurum-accordion summary::after { content: '+'; font-size: 1.25rem; font-weight: 300; color: var(--aurum-accent); transition: transform 0.3s ease; }
.aurum-accordion[open] summary::after { transform: rotate(45deg); }
.aurum-accordion__body { padding-bottom: 1.25rem; font-size: 0.875rem; line-height: 1.8; color: var(--aurum-muted); }
.aurum-accordion__body p + p { margin-top: 0.75rem; }
.aurum-spec { display: flex; align-items: baseline; justify-content: space-between; gap: 1.5rem; border-bottom: 1px solid color-mix(in srgb, var(--aurum-line) 70%, transparent); padding-block: 0.65rem; }
.aurum-spec:first-child { padding-top: 0; }
.aurum-spec dt { font-size: 0.5625rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-spec dd { font-size: 0.875rem; text-align: right; color: var(--aurum-ink); }

/* --- Order ---------------------------------------------------------------- */
.aurum-order { overflow: hidden; background: var(--aurum-bg); padding-block: clamp(2rem, 4cqw, 4rem) clamp(4rem, 7cqw, 8rem); }
.aurum-order__head { max-width: 56rem; margin-top: clamp(1.5rem, 2.6cqw, 2.5rem); }
.aurum-order__title { margin-top: clamp(1rem, 1.8cqw, 1.5rem); font-family: var(--aurum-display); font-size: clamp(2rem, 4.8cqw, 4rem); font-weight: 400; line-height: 1.02; letter-spacing: 0.03em; color: var(--aurum-ink); }
.aurum-order__title em { display: block; font-style: normal; color: transparent; -webkit-text-stroke: 0.014em var(--aurum-accent); }
.aurum-order__intro { margin-top: clamp(1.25rem, 2cqw, 1.75rem); max-width: 58ch; font-size: clamp(0.9375rem, 1.05cqw, 1.0625rem); line-height: 1.85; color: var(--aurum-muted); }
.aurum-order__grid { display: grid; gap: clamp(2.5rem, 4cqw, 4rem); margin-top: clamp(2.5rem, 4.5cqw, 4.5rem); }
@container (min-width: 980px) { .aurum-order__grid { grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); align-items: start; } }
.aurum-form { display: flex; flex-direction: column; gap: clamp(2.5rem, 4cqw, 3.5rem); }
.aurum-form__section-head { display: flex; align-items: baseline; gap: 1rem; border-bottom: 1px solid var(--aurum-line); padding-bottom: 0.75rem; }
.aurum-form__step { font-family: var(--aurum-label); font-size: 1.5rem; line-height: 1; color: transparent; -webkit-text-stroke: 1px var(--aurum-accent); }
.aurum-form__title { font-size: 0.6875rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--aurum-ink); }
.aurum-form__desc { margin-top: 1rem; max-width: 54ch; font-size: 0.8125rem; line-height: 1.7; color: var(--aurum-muted); }
.aurum-form__grid { display: grid; grid-template-columns: 1fr; gap: 1.75rem 1.5rem; margin-top: 1.5rem; }
@container (min-width: 560px) { .aurum-form__grid { grid-template-columns: 1fr 1fr; } .aurum-form__span { grid-column: 1 / -1; } }
.aurum-field { display: block; }
.aurum-field__label { font-size: 0.625rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-field__required { margin-left: 0.25rem; color: var(--aurum-accent); }
.aurum-field input, .aurum-field textarea {
  width: 100%;
  margin-top: 0.5rem;
  padding: 0 0 0.5rem;
  border: 0;
  border-bottom: 1px solid var(--aurum-line);
  border-radius: 0;
  background: transparent;
  color: var(--aurum-ink);
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s ease;
}
.aurum-field input:focus, .aurum-field textarea:focus { border-color: var(--aurum-accent); }
.aurum-field textarea { resize: none; }
.aurum-choice { display: flex; align-items: flex-start; gap: 0.75rem; border: 1px solid var(--aurum-line); padding: 1rem; cursor: pointer; transition: border-color 0.3s ease, background-color 0.3s ease; }
.aurum-choice:hover { border-color: color-mix(in srgb, var(--aurum-accent) 40%, transparent); }
.aurum-choice[data-active='true'] { border-color: color-mix(in srgb, var(--aurum-accent) 70%, transparent); background: color-mix(in srgb, var(--aurum-accent) 6%, transparent); }
.aurum-choice:focus-within { outline: 2px solid var(--aurum-accent); outline-offset: 2px; }
.aurum-choice input { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.aurum-choice__mark { display: flex; width: 0.875rem; height: 0.875rem; margin-top: 0.2rem; flex: none; align-items: center; justify-content: center; border: 1px solid color-mix(in srgb, var(--aurum-muted) 50%, transparent); }
.aurum-choice[data-active='true'] .aurum-choice__mark { border-color: var(--aurum-accent); }
.aurum-choice__dot { width: 0.375rem; height: 0.375rem; background: var(--aurum-accent); transform: rotate(45deg); }
.aurum-choice__label { display: block; font-size: 0.6875rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--aurum-ink); }
.aurum-choice[data-active='true'] .aurum-choice__label { color: var(--aurum-accent); }
.aurum-choice__detail { display: block; margin-top: 0.375rem; font-size: 0.8125rem; line-height: 1.6; color: var(--aurum-muted); }
.aurum-choices { display: grid; grid-template-columns: 1fr; gap: 0.75rem; margin-top: 1.5rem; }
@container (min-width: 620px) { .aurum-choices--two { grid-template-columns: 1fr 1fr; } }
.aurum-summary { border: 1px solid var(--aurum-line); background: var(--aurum-surface); padding: clamp(1.25rem, 2.2cqw, 2rem); }
@container (min-width: 980px) { .aurum-summary { position: sticky; top: 1.5rem; } }
.aurum-summary__head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; border-bottom: 1px solid var(--aurum-line); padding-bottom: 1rem; }
.aurum-summary__title { font-size: 0.625rem; letter-spacing: 0.26em; text-transform: uppercase; color: var(--aurum-accent); }
.aurum-summary__ref { font-size: 0.5625rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-summary__piece { display: flex; gap: 1rem; margin-top: 1.25rem; }
.aurum-summary__thumb { width: 5rem; aspect-ratio: 4 / 5; flex: none; border: 1px solid var(--aurum-line); overflow: hidden; background: var(--aurum-surface-2); }
.aurum-summary__thumb img { width: 100%; height: 100%; object-fit: cover; }
.aurum-summary__name { font-family: var(--aurum-serif); font-size: clamp(1.125rem, 1.5cqw, 1.35rem); line-height: 1.25; color: var(--aurum-ink); }
.aurum-summary__meta { margin-top: 0.5rem; font-size: 0.5625rem; line-height: 1.6; letter-spacing: 0.16em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-summary__rows { margin-top: 1.5rem; border-block: 1px solid var(--aurum-line); padding-block: 0.25rem; }
.aurum-summary__row { display: flex; align-items: baseline; justify-content: space-between; gap: 1.5rem; padding-block: 0.75rem; font-size: 0.8125rem; }
.aurum-summary__row dt { font-size: 0.5625rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-summary__row dd { text-align: right; color: var(--aurum-ink); }
.aurum-summary__row--gold dd { color: var(--aurum-accent); }
.aurum-summary__total { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding-top: 1rem; }
.aurum-summary__total-label { font-size: 0.625rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-summary__total-value { font-family: var(--aurum-serif); font-size: clamp(1.5rem, 2.2cqw, 2rem); line-height: 1; letter-spacing: 0.04em; color: var(--aurum-accent); }
.aurum-summary__note { margin-top: 1rem; font-size: 0.5625rem; line-height: 1.7; letter-spacing: 0.16em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-summary__concierge { margin-top: 1rem; border: 1px solid color-mix(in srgb, var(--aurum-line) 70%, transparent); padding: 1.25rem; }
.aurum-summary__concierge p { font-family: var(--aurum-serif); font-size: 1.125rem; color: var(--aurum-ink); }
.aurum-summary__concierge small { display: block; margin-top: 0.5rem; font-size: 0.8125rem; line-height: 1.6; color: var(--aurum-muted); }
.aurum-summary__concierge a { color: var(--aurum-accent); text-decoration: underline; text-underline-offset: 4px; text-decoration-color: color-mix(in srgb, var(--aurum-accent) 40%, transparent); }
.aurum-receipt { max-width: 48rem; margin-top: clamp(2rem, 4cqw, 3.5rem); }
.aurum-receipt__mark { display: flex; width: 4rem; height: 4rem; align-items: center; justify-content: center; border: 1px solid var(--aurum-accent); border-radius: 50%; color: var(--aurum-accent); font-size: 1.5rem; }
.aurum-receipt__eyebrow { margin-left: 1.25rem; font-size: 0.625rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--aurum-accent); }
.aurum-receipt__title { margin-top: clamp(1.5rem, 2.6cqw, 2.25rem); font-family: var(--aurum-display); font-size: clamp(2rem, 4.4cqw, 3.5rem); font-weight: 400; line-height: 1.05; letter-spacing: 0.03em; color: var(--aurum-ink); }
.aurum-receipt__intro { margin-top: clamp(1.25rem, 2cqw, 1.5rem); max-width: 56ch; font-size: clamp(0.9375rem, 1.05cqw, 1.0625rem); line-height: 1.85; color: var(--aurum-muted); }
.aurum-receipt__card { margin-top: clamp(2rem, 3cqw, 2.5rem); border: 1px solid var(--aurum-line); background: var(--aurum-surface); padding: clamp(1.25rem, 3cqw, 2.25rem); }
.aurum-receipt__head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 1rem; border-bottom: 1px solid var(--aurum-line); padding-bottom: 1.25rem; }
.aurum-receipt__label { font-size: 0.5625rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-receipt__ref { margin-top: 0.25rem; font-family: var(--aurum-serif); font-size: clamp(1.5rem, 2.4cqw, 2rem); letter-spacing: 0.08em; color: var(--aurum-ink); }
.aurum-receipt__total { margin-top: 0.25rem; font-family: var(--aurum-serif); font-size: clamp(1.5rem, 2.4cqw, 2rem); color: var(--aurum-accent); }
.aurum-receipt__steps { display: grid; grid-template-columns: 1fr; gap: 1.5rem; margin-top: clamp(2rem, 3.5cqw, 3rem); }
@container (min-width: 620px) { .aurum-receipt__steps { grid-template-columns: repeat(3, 1fr); } }
.aurum-receipt__step { border-top: 1px solid var(--aurum-line); padding-top: 1rem; }
.aurum-receipt__step-num { font-family: var(--aurum-label); font-size: 1.5rem; line-height: 1; color: transparent; -webkit-text-stroke: 1px var(--aurum-accent); }
.aurum-receipt__step-title { margin-top: 0.75rem; font-size: 0.625rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--aurum-accent); }
.aurum-receipt__step-body { margin-top: 0.5rem; font-size: 0.8125rem; line-height: 1.7; color: var(--aurum-muted); }
.aurum-receipt__actions { display: flex; flex-direction: column; gap: 0.75rem; margin-top: clamp(2rem, 3.5cqw, 3rem); }
@container (min-width: 560px) { .aurum-receipt__actions { flex-direction: row; } .aurum-receipt__actions .aurum-btn--gold { width: auto; padding-inline: 2.5rem; } }

.aurum-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }

/* --- Section furniture ---------------------------------------------------- */
.aurum-section { position: relative; overflow: hidden; background: var(--aurum-bg); }
.aurum-section--top-rule { border-top: 1px solid var(--aurum-line); }
.aurum-section__glow { position: absolute; inset: 0; pointer-events: none; }

.aurum-heading-row { display: flex; flex-direction: column; gap: 2rem; border-bottom: 1px solid var(--aurum-line); }
@container (min-width: 640px) {
  .aurum-heading-row { flex-direction: row; align-items: flex-end; justify-content: space-between; }
}
.aurum-heading-row .aurum-eyebrow { padding-bottom: 1.25rem; }
@container (min-width: 640px) { .aurum-heading-row .aurum-eyebrow { padding-bottom: 1.5rem; } }

.aurum-tabs { display: flex; max-width: 100%; gap: 0; margin-bottom: -1px; overflow-x: auto; scrollbar-width: none; }
.aurum-tabs::-webkit-scrollbar { display: none; }
.aurum-tab {
  display: flex;
  min-height: 2.75rem;
  flex: none;
  align-items: center;
  border: 1px solid transparent;
  background: transparent;
  padding: 0.75rem clamp(0.375rem, 1.9cqw, 2rem);
  font-family: var(--aurum-body);
  font-size: clamp(0.625rem, 0.82cqw, 0.8125rem);
  letter-spacing: 0.16em;
  line-height: 1.2;
  text-align: center;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--aurum-muted);
  cursor: pointer;
  transition: color 0.3s ease, border-color 0.3s ease, background-color 0.3s ease;
}
.aurum-tab:hover { color: var(--aurum-ink); }
.aurum-tab[data-active='true'] {
  border-color: color-mix(in srgb, var(--aurum-accent) 55%, transparent);
  background: color-mix(in srgb, var(--aurum-glow) 42%, transparent);
  color: var(--aurum-ink);
}
.aurum-tab:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 2px; }

/* --- Card variants -------------------------------------------------------- */
.aurum-card--row { min-width: 0; }
.aurum-card--row .aurum-card__media { aspect-ratio: 5 / 4; }
.aurum-card--compact .aurum-card__media { aspect-ratio: 1 / 1; }
.aurum-card--compact .aurum-card__body { padding: clamp(1.25rem, 2.2cqw, 2rem); }
.aurum-card__name { position: static; }
.aurum-card__name a { color: inherit; text-decoration: none; }
.aurum-card__name a::after { content: ''; position: absolute; inset: 0; z-index: 1; border-radius: inherit; }
.aurum-card__name a:focus-visible { outline: none; }
.aurum-card:has(a:focus-visible) { outline: 2px solid var(--aurum-accent); outline-offset: 4px; }
.aurum-card__cta { position: relative; z-index: 2; text-decoration: none; }
.aurum-card--row .aurum-card__body { padding-top: clamp(1rem, 1.6cqw, 1.5rem); }
.aurum-card--row .aurum-card__price { margin-bottom: clamp(1rem, 1.6cqw, 1.5rem); }

/* --- Collection grid ------------------------------------------------------ */
.aurum-grid { display: grid; grid-template-columns: 1fr; gap: clamp(1.5rem, 3.3cqw, 3.5rem); margin-top: clamp(2.5rem, 7cqw, 7.5rem); }
@container (min-width: 600px) { .aurum-grid { grid-template-columns: 1fr 1fr; } }
@container (min-width: 980px) { .aurum-grid { grid-template-columns: repeat(3, 1fr); } }
.aurum-grid__tile {
  position: relative;
  display: flex;
  height: 100%;
  min-height: 18rem;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  border: 1px solid var(--aurum-line);
  background: var(--aurum-surface);
  padding: clamp(1.5rem, 2.4cqw, 2rem);
  color: inherit;
  text-decoration: none;
  transition: border-color 0.5s ease;
}
.aurum-grid__tile:hover { border-color: color-mix(in srgb, var(--aurum-accent) 50%, transparent); }
.aurum-grid__tile:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 4px; }
.aurum-grid__tile-glow { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(70% 60% at 100% 0%, color-mix(in srgb, var(--aurum-glow) 26%, transparent), transparent 72%); }
.aurum-grid__tile-glyph { position: absolute; right: -2rem; bottom: -2.5rem; width: 11rem; max-width: 50%; color: var(--aurum-accent); opacity: 0.06; pointer-events: none; transition: opacity 0.5s ease; }
.aurum-grid__tile:hover .aurum-grid__tile-glyph { opacity: 0.11; }
.aurum-grid__tile-top { position: relative; display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; }
.aurum-grid__tile-eyebrow { font-size: 0.625rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--aurum-accent); }
.aurum-grid__tile-arrow { display: flex; width: 2.5rem; height: 2.5rem; flex: none; align-items: center; justify-content: center; border: 1px solid color-mix(in srgb, var(--aurum-accent) 40%, transparent); border-radius: 50%; color: var(--aurum-accent); transition: background-color 0.3s ease, color 0.3s ease; }
.aurum-grid__tile:hover .aurum-grid__tile-arrow { background: var(--aurum-accent); color: var(--aurum-on-gold); }
.aurum-grid__tile-body { position: relative; margin-top: 3rem; }
.aurum-grid__tile-title { font-family: var(--aurum-serif); font-size: clamp(1.5rem, 2cqw, 2rem); font-weight: 500; line-height: 1.05; letter-spacing: 0.04em; color: var(--aurum-ink); }
.aurum-grid__tile-title span { color: var(--aurum-accent); }
.aurum-grid__tile-copy { margin-top: 0.75rem; max-width: 28ch; font-size: 0.8125rem; line-height: 1.6; color: var(--aurum-muted); }
.aurum-grid__tile-meta { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.25rem; border-top: 1px solid color-mix(in srgb, var(--aurum-accent) 30%, transparent); padding-top: 0.75rem; font-size: 0.5625rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--aurum-accent); }

/* --- Header nav ----------------------------------------------------------- */
.aurum-nav { position: relative; display: none; align-items: center; gap: clamp(1.25rem, 2.6cqw, 2.75rem); }
@container (min-width: 900px) {
  .aurum-nav { display: flex; }
  .aurum-header__toggle { display: none; }
}
.aurum-nav__item { position: relative; }
.aurum-nav__toggle-icon { transition: transform 0.3s ease; }
.aurum-nav__item:hover .aurum-nav__toggle-icon,
.aurum-nav__item:focus-within .aurum-nav__toggle-icon { transform: rotate(180deg); }
.aurum-nav__menu {
  position: absolute;
  top: 100%;
  left: 50%;
  z-index: 20;
  width: 15rem;
  padding-top: 0.75rem;
  visibility: hidden;
  opacity: 0;
  transform: translate(-50%, -4px);
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
}
.aurum-nav__item:hover .aurum-nav__menu,
.aurum-nav__item:focus-within .aurum-nav__menu { visibility: visible; opacity: 1; transform: translate(-50%, 0); }
.aurum-nav__menu-inner { border: 1px solid var(--aurum-line); background: var(--aurum-surface); padding: 0.5rem; }
.aurum-nav__menu-title { padding: 0.5rem 0.75rem; font-size: 0.5625rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--aurum-accent); }
.aurum-nav__sublink {
  display: flex;
  min-height: 2.5rem;
  align-items: center;
  padding: 0 0.75rem;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
  color: var(--aurum-muted);
  transition: background-color 0.3s ease, color 0.3s ease;
}
.aurum-nav__sublink:hover { background: color-mix(in srgb, var(--aurum-glow) 30%, transparent); color: var(--aurum-accent); }
.aurum-nav__sublink:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: -2px; }
.aurum-header__brand-icon { transition: transform 0.5s ease; }
.aurum-header__brand:hover .aurum-header__brand-icon { transform: rotate(6deg); }
.aurum-header__panel-link { display: flex; min-height: 3rem; align-items: center; border-bottom: 1px solid var(--aurum-line); font-size: 0.75rem; letter-spacing: 0.18em; text-decoration: none; text-transform: uppercase; color: var(--aurum-muted); }
.aurum-header__panel-link:last-child { border-bottom: 0; }
.aurum-header__panel-sub { display: flex; min-height: 2.5rem; align-items: center; padding-left: 1rem; border-bottom: 1px solid color-mix(in srgb, var(--aurum-line) 70%, transparent); font-size: 0.6875rem; letter-spacing: 0.12em; text-decoration: none; text-transform: uppercase; color: color-mix(in srgb, var(--aurum-muted) 82%, transparent); }
.aurum-header__panel-sub:hover, .aurum-header__panel-link:hover { color: var(--aurum-accent); }
.aurum-header__panel-sub:focus-visible, .aurum-header__panel-link:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 2px; }

/* --- Footer --------------------------------------------------------------- */
.aurum-footer__mark { height: clamp(4.5rem, 7cqw, 7.5rem); width: auto; color: var(--aurum-accent); }

/* --- Craft dial ----------------------------------------------------------- */
.aurum-dial { position: relative; width: min(76%, 30rem); aspect-ratio: 1 / 1; }
.aurum-dial__ring { position: absolute; border-radius: 50%; border: 1px solid color-mix(in srgb, var(--aurum-accent) 20%, transparent); }
.aurum-dial__ring--inner { inset: 6.5%; border-color: color-mix(in srgb, var(--aurum-accent) 12%, transparent); }
.aurum-dial__tick { position: absolute; inset: 0; }
.aurum-dial__tick span { position: absolute; top: 2.4%; left: 50%; width: 1px; height: 1.4%; background: color-mix(in srgb, var(--aurum-accent) 30%, transparent); transform: translateX(-50%); }
.aurum-dial__tick span[data-major='true'] { width: 2px; height: 2.4%; background: color-mix(in srgb, var(--aurum-accent) 55%, transparent); }
.aurum-dial__face {
  position: absolute;
  inset: 13%;
  border: 1px solid color-mix(in srgb, var(--aurum-accent) 10%, transparent);
  border-radius: 50%;
  background: radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--aurum-surface-3) 75%, var(--aurum-bg)), var(--aurum-bg) 78%);
}
.aurum-dial__mark { position: absolute; top: 17%; left: 50%; width: 2rem; height: auto; color: var(--aurum-accent); transform: translateX(-50%); opacity: 0.9; }
.aurum-dial__hand { position: absolute; bottom: 50%; left: 50%; transform-origin: 50% 100%; }
.aurum-dial__hand--hour { width: 1.5px; height: 26%; background: var(--aurum-ink); transform: translateX(-50%); }
.aurum-dial__hand--minute { width: 1px; height: 35%; background: var(--aurum-ink); transform: translateX(-50%); }
.aurum-dial__hand--second { width: 1px; height: 39%; background: color-mix(in srgb, var(--aurum-accent) 80%, transparent); transform: translateX(-50%); }
.aurum-dial__pin { position: absolute; top: 50%; left: 50%; display: flex; width: 0.625rem; height: 0.625rem; align-items: center; justify-content: center; border: 1px solid color-mix(in srgb, var(--aurum-accent) 70%, transparent); border-radius: 50%; background: var(--aurum-bg); transform: translate(-50%, -50%); }
.aurum-dial__pin span { width: 0.25rem; height: 0.25rem; border-radius: 50%; background: var(--aurum-accent); }

/* --- Product extras ------------------------------------------------------- */
.aurum-product__actions .aurum-btn { width: 100%; }
.aurum-gallery__main { cursor: zoom-in; }
.aurum-gallery__zoom {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  width: 2.5rem;
  height: 2.5rem;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--aurum-line);
  background: color-mix(in srgb, var(--aurum-bg) 70%, transparent);
  color: var(--aurum-ink);
  backdrop-filter: blur(6px);
  pointer-events: none;
}
.aurum-lightbox { position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center; background: rgba(8, 7, 6, 0.96); padding: clamp(1rem, 4cqw, 3rem); }
.aurum-lightbox img { max-width: 100%; max-height: 100%; object-fit: contain; }
.aurum-lightbox__close { position: absolute; top: 1.5rem; right: 1.5rem; display: flex; width: 3rem; height: 3rem; align-items: center; justify-content: center; border: 1px solid var(--aurum-line); background: transparent; color: var(--aurum-ink); font-size: 1.25rem; cursor: pointer; }
.aurum-lightbox__close:focus-visible { outline: 2px solid var(--aurum-accent); outline-offset: 2px; }

/* --- Order extras --------------------------------------------------------- */
.aurum-form { display: flex; flex-direction: column; gap: clamp(2.5rem, 4cqw, 3.5rem); }
.aurum-form__actions { display: flex; flex-direction: column; gap: 1rem; margin-top: clamp(1.5rem, 2.5cqw, 2rem); }
.aurum-form__actions .aurum-btn { width: 100%; }
.aurum-field select {
  width: 100%;
  margin-top: 0.5rem;
  padding: 0 0 0.5rem;
  border: 0;
  border-bottom: 1px solid var(--aurum-line);
  border-radius: 0;
  background: transparent;
  color: var(--aurum-ink);
  font-size: 1rem;
  outline: none;
  cursor: pointer;
}
.aurum-field select:focus { border-color: var(--aurum-accent); }
.aurum-field select option { background: var(--aurum-surface); color: var(--aurum-ink); }
.aurum-summary__piece-actions { margin-top: 0.75rem; }
.aurum-summary__piece-actions a { font-size: 0.5625rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--aurum-accent); text-decoration: none; }
.aurum-summary__piece-actions a:hover { text-decoration: underline; text-underline-offset: 4px; }
.aurum-form__error { margin-top: 0.75rem; font-size: 0.75rem; letter-spacing: 0.04em; color: #d98b7a; }
.aurum-receipt__actions .aurum-btn { width: 100%; }
@container (min-width: 560px) { .aurum-receipt__actions { flex-direction: row; } .aurum-receipt__actions .aurum-btn { width: auto; padding-inline: 2.5rem; } }

/* --- Small corrections ---------------------------------------------------- */
.aurum-grid__tile--wide { grid-column: span 1; }
@container (min-width: 980px) { .aurum-grid__tile--wide { grid-column: span 2; } }
.aurum-grid__tile-body,
.aurum-grid__tile-title,
.aurum-grid__tile-copy { display: block; }
@container (max-width: 560px) { .aurum-rail__arrows { display: none; } }
.aurum-card--tall .aurum-card__media { aspect-ratio: 4 / 5; }
.aurum-ticker--free:hover .aurum-ticker__track { animation-play-state: running; }
.aurum-field__label { display: block; }
.aurum-field input::placeholder,
.aurum-field textarea::placeholder { color: color-mix(in srgb, var(--aurum-muted) 46%, transparent); }
.aurum-field input,
.aurum-field textarea,
.aurum-field select { caret-color: var(--aurum-accent); }
.aurum-accordion__body dl { margin: 0; }
.aurum-quote__footer { flex-wrap: wrap; text-align: center; }
.aurum-rail { cursor: grab; }
.aurum-rail[data-dragging='true'] { cursor: grabbing; }
.aurum-rail:focus-visible { outline: 1px solid var(--aurum-accent); outline-offset: 4px; }
.aurum-rail__arrow[aria-disabled='true'] { opacity: 0.35; }
.aurum-rail__arrow[aria-disabled='true']:hover { color: var(--aurum-muted); border-color: var(--aurum-line); }
.aurum-dial__mark svg { display: block; width: 100%; height: auto; }
.aurum-hero__watch img { width: 100%; height: auto; }
.aurum-product__desc + .aurum-product__highlights { margin-top: clamp(1.5rem, 2.4cqw, 2rem); }

@media (prefers-reduced-motion: reduce) {
  .aurum-root *, .aurum-root *::before, .aurum-root *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
  .aurum-hero__float, .aurum-ticker__track, .aurum-gear, .aurum-ripple, .aurum-balance { animation: none !important; }
  .aurum-quote__word { opacity: 1 !important; }
}
`;
// framer/Hero.tsx
const entrance = {
	hidden: {},
	visible: { transition: {
		staggerChildren: .12,
		delayChildren: .15
	} }
};
const lineIn = {
	hidden: { y: "110%" },
	visible: {
		y: "0%",
		transition: {
			duration: .9,
			ease: [
				.16,
				1,
				.3,
				1
			]
		}
	}
};
const softIn = {
	hidden: {
		opacity: 0,
		y: 24
	},
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: .8,
			ease: [
				.22,
				1,
				.36,
				1
			]
		}
	}
};
const watchIn = {
	hidden: {
		opacity: 0,
		scale: .92,
		rotate: -4
	},
	visible: {
		opacity: 1,
		scale: 1,
		rotate: 0,
		transition: {
			duration: 1.2,
			ease: [
				.16,
				1,
				.3,
				1
			],
			delay: .2
		}
	}
};
/**
* AURUM hero — eyebrow, three-part display headline, watch, price and the
* signature CTA. Parallax, pointer tilt and the idle float are all optional
* and switch off under reduced-motion.
*/
/**
* @framerSupportedLayoutWidth any
* @framerSupportedLayoutHeight auto
*/
function Hero(props) {
	useAurumStyles();
	const { eyebrow = "Swiss made · Since 1952", headline = [
		{ text: "Precision" },
		{
			text: "Beyond",
			outlined: true
		},
		{ text: "Time" }
	], body = "Each AURUM timepiece is a masterwork of mechanical precision, hand-assembled by master watchmakers in the Vallée de Joux. One hundred and forty-two individual components, infinite possibility.", ctaLabel = "Explore collection", ctaHref = "#collection", watchImage, watchAlt = "AURUM timepiece", showGhost = true, ghostText = "1952", showPrice = true, priceLabel = "Starting from", pricePrefix = "CHF", price = 4900 } = props;
	const reduce = useReducedMotion() ?? false;
	const sectionRef = useRef(null);
	const watchRef = useRef(null);
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start start", "end start"]
	});
	const watchParallax = useTransform(scrollYProgress, [0, 1], [0, 90]);
	const ghostParallax = useTransform(scrollYProgress, [0, 1], [0, -120]);
	const tiltX = useSpring(0, {
		stiffness: 120,
		damping: 18,
		mass: .4
	});
	const tiltY = useSpring(0, {
		stiffness: 120,
		damping: 18,
		mass: .4
	});
	const priceText = [pricePrefix, formatNumber(useCountUp(price, {
		duration: 1.4,
		delay: .9
	}))].filter(Boolean).join(" ");
	const src = imageSrc(watchImage);
	function handlePointerMove(event) {
		if (reduce || event.pointerType !== "mouse") return;
		const watch = watchRef.current?.getBoundingClientRect();
		if (!watch) return;
		const offsetX = (event.clientX - (watch.left + watch.width / 2)) / watch.width;
		const offsetY = (event.clientY - (watch.top + watch.height / 2)) / watch.height;
		tiltY.set(Math.max(-1, Math.min(1, offsetX)) * 6);
		tiltX.set(Math.max(-1, Math.min(1, offsetY)) * -6);
	}
	function handlePointerLeave() {
		tiltX.set(0);
		tiltY.set(0);
	}
	return <section ref={sectionRef} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave} className="aurum-root aurum-hero" style={themeVars(props)} aria-labelledby="aurum-hero-title">
      {showGhost && <div aria-hidden="true" className="aurum-hero__ghost">
          <motion.span style={{
		y: reduce ? 0 : ghostParallax,
		color: "transparent",
		WebkitTextStroke: "1.2px var(--aurum-ghost)"
	}}>
            {ghostText}
          </motion.span>
        </div>}

      <div className="aurum-container aurum-hero__inner">
        <div className="aurum-hero__grid">
          <motion.div className="aurum-hero__copy" variants={entrance} initial={reduce ? "visible" : "hidden"} animate="visible">
            <p className="aurum-eyebrow">{eyebrow}</p>

            <h1 id="aurum-hero-title" className="aurum-hero__title">
              {headline.map((line, index) => <span key={`${line.text}-${index}`} className="aurum-hero__line">
                  <motion.span variants={lineIn} style={{ display: "block" }}>
                    <span className={line.outlined ? "aurum-hero__line--outline" : "aurum-hero__line--solid"} style={{
		display: "block",
		backgroundImage: line.outlined ? "linear-gradient(100deg, transparent 34%, color-mix(in srgb, var(--aurum-gold-bright) 65%, transparent) 50%, transparent 66%)" : void 0,
		backgroundSize: line.outlined ? "220% 100%" : void 0,
		backgroundClip: line.outlined ? "text" : void 0,
		WebkitBackgroundClip: line.outlined ? "text" : void 0
	}}>
                      {line.text}
                    </span>
                  </motion.span>
                </span>)}
            </h1>

            <motion.p className="aurum-hero__body" variants={softIn}>
              {body}
            </motion.p>

            <motion.div className="aurum-hero__cta" variants={softIn}>
              <a className="aurum-btn aurum-btn--hero" href={ctaHref}>
                <span>{ctaLabel}</span>
              </a>
            </motion.div>
          </motion.div>

          <div className="aurum-hero__watch">
            <motion.div variants={watchIn} initial={reduce ? "visible" : "hidden"} animate="visible">
              <motion.div style={{
		y: reduce ? 0 : watchParallax,
		rotateX: reduce ? 0 : tiltX,
		rotateY: reduce ? 0 : tiltY,
		transformPerspective: 1200
	}}>
                <motion.div ref={watchRef} animate={reduce ? void 0 : {
		y: [
			0,
			-8,
			0
		],
		transition: {
			duration: 6,
			repeat: Infinity,
			ease: "easeInOut"
		}
	}} style={{ position: "relative" }}>
                  {src ? <img src={src} srcSet={imageSrcSet(watchImage)} alt={imageAlt(watchImage, watchAlt)} /> : <WatchDial label="AURUM" />}
                  <div aria-hidden="true" className="aurum-hero__fade" />
                </motion.div>
              </motion.div>
            </motion.div>

            {showPrice && <motion.div className="aurum-hero__price" variants={softIn} initial={reduce ? "visible" : "hidden"} animate="visible">
                <p className="aurum-hero__price-label">{priceLabel}</p>
                <p className="aurum-hero__price-value">{priceText}</p>
              </motion.div>}
          </div>
        </div>
      </div>
    </section>;
}
Hero.defaultProps = {
	eyebrow: "Swiss made · Since 1952",
	headline: [
		{ text: "Precision" },
		{
			text: "Beyond",
			outlined: true
		},
		{ text: "Time" }
	],
	body: "Each AURUM timepiece is a masterwork of mechanical precision, hand-assembled by master watchmakers in the Vallée de Joux. One hundred and forty-two individual components, infinite possibility.",
	ctaLabel: "Explore collection",
	ctaHref: "#collection",
	showGhost: true,
	ghostText: "1952",
	showPrice: true,
	priceLabel: "Starting from",
	pricePrefix: "CHF",
	price: 4900
};
addPropertyControls(Hero, {
	eyebrow: {
		type: ControlType.String,
		title: "Eyebrow",
		defaultValue: "Swiss made · Since 1952"
	},
	headline: {
		type: ControlType.Array,
		title: "Headline",
		maxCount: 5,
		control: {
			type: ControlType.Object,
			controls: {
				text: {
					type: ControlType.String,
					defaultValue: "Precision"
				},
				outlined: {
					type: ControlType.Boolean,
					title: "Outline",
					defaultValue: false
				}
			}
		},
		defaultValue: [
			{
				text: "Precision",
				outlined: false
			},
			{
				text: "Beyond",
				outlined: true
			},
			{
				text: "Time",
				outlined: false
			}
		]
	},
	body: {
		type: ControlType.String,
		title: "Body",
		displayTextArea: true,
		defaultValue: "Each AURUM timepiece is a masterwork of mechanical precision, hand-assembled by master watchmakers in the Vallée de Joux. One hundred and forty-two individual components, infinite possibility."
	},
	ctaLabel: {
		type: ControlType.String,
		title: "CTA label",
		defaultValue: "Explore collection"
	},
	ctaHref: {
		type: ControlType.String,
		title: "CTA link",
		defaultValue: "#collection"
	},
	watchImage: {
		type: ControlType.ResponsiveImage,
		title: "Watch image",
		description: "Leave empty to show the drawn dial."
	},
	watchAlt: {
		type: ControlType.String,
		title: "Watch alt text",
		defaultValue: "AURUM timepiece"
	},
	showGhost: {
		type: ControlType.Boolean,
		title: "Ghost numeral",
		defaultValue: true
	},
	ghostText: {
		type: ControlType.String,
		title: "Ghost text",
		defaultValue: "1952"
	},
	showPrice: {
		type: ControlType.Boolean,
		title: "Show price",
		defaultValue: true
	},
	priceLabel: {
		type: ControlType.String,
		title: "Price label",
		defaultValue: "Starting from"
	},
	pricePrefix: {
		type: ControlType.String,
		title: "Currency",
		defaultValue: "CHF"
	},
	price: {
		type: ControlType.Number,
		title: "Price",
		defaultValue: 4900,
		min: 0,
		step: 100
	},
	...themeControls
});
export { Hero as default };
