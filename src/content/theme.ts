// ─────────────────────────────────────────────────────────────────────────────
//  THE COLOUR PALETTE — change the values here and the whole site follows.
//  These become CSS variables (--palette-slate, --palette-rose, …) on <html>;
//  globals.css maps them to roles (background, text, accent, dark sections…).
//  Nothing else in the site uses a hard-coded colour.
// ─────────────────────────────────────────────────────────────────────────────

export const palette = {
  slate: "#2F4454", // dark sections: skills strip, gallery, selected work, footer
  wine: "#2E151B", // deepest sections: contact, mobile menu
  rose: "#DA7B93", // accent: buttons, highlights, progress line
  teal: "#376E6F", // second accent: glows, soft backgrounds
  forest: "#1C3334", // text on light pages; page background in dark mode
  paper: "#F4EFF0", // light page background (a whisper of rose)
  white: "#FFFFFF",
  ok: "#3FB68B", // "available" dot, success messages
  error: "#FF9A9A", // error messages
  shadow: "#0A1414", // shadows and photo frames
} as const;

/** CSS custom properties for the root element: { "--palette-slate": "#2F4454", … } */
export const paletteVars = Object.fromEntries(
  Object.entries(palette).map(([k, v]) => [`--palette-${k}`, v]),
) as Record<string, string>;
