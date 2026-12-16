// node scripts/check-contrast.mjs — fails if any token pair used for text or controls drops below WCAG 2.2 AA.
// Reads the tokens from globals.css so the check can't drift from the real palette.
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const t = Object.fromEntries([...css.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6})\b/gi)].map(([, k, v]) => [k, v]));
t.white = "#ffffff";
t.black = "#000000";

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(t[a]), lum(t[b])].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Known answer: black on white is exactly 21:1.
if (Math.abs(ratio("black", "white") - 21) > 1e-9) throw new Error("contrast formula is wrong");

const pairs = [
  // [foreground, background, minimum] — 4.5 for text, 3 for UI boundaries and focus rings
  ["ink", "canvas", 4.5],
  ["ink", "surface", 4.5],
  ["ink", "surface-sage", 4.5],
  ["muted", "canvas", 4.5],
  ["muted", "surface", 4.5],
  ["muted", "surface-sage", 4.5],
  ["brand", "canvas", 4.5],
  ["brand", "surface-sage", 4.5],
  ["brand-hover", "canvas", 4.5],
  ["white", "brand", 4.5],
  ["white", "brand-hover", 4.5],
  ["error", "surface", 4.5],
  ["control-border", "canvas", 3],
  ["focus", "canvas", 3],
  ["focus", "surface-sage", 3],
];

let failed = 0;
for (const [fg, bg, min] of pairs) {
  if (!t[fg] || !t[bg]) throw new Error(`missing token: ${t[fg] ? bg : fg}`);
  const r = ratio(fg, bg);
  if (r < min) failed++;
  console.log(`${r >= min ? "ok  " : "FAIL"} ${fg} on ${bg}: ${r.toFixed(2)}:1 (needs ${min})`);
}
process.exit(failed ? 1 : 0);
