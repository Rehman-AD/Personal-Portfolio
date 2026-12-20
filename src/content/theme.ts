// ─────────────────────────────────────────────────────────────────────────────
//  THE COLOUR PALETTE — change the values here and the whole site follows.
//  These become CSS variables (--palette-black, --palette-cyan, …) on <html>;
//  globals.css maps them to roles (background, text, accent, sections…).
//  Nothing else in the site uses a hard-coded colour.
//
//  Direction (from dark-UI research): near-black instead of pure #000, slightly
//  lighter surfaces for depth, off-white text, ONE electric accent used sparingly.
// ─────────────────────────────────────────────────────────────────────────────

export const palette = {
  // surfaces (darkest → lightest)
  night: "#060607", // contact section, mobile menu
  black: "#0A0A0B", // main page background
  carbon: "#111215", // alternate sections: skills strip, gallery, work, footer

  // text
  ivory: "#EDEDEF", // main text (off-white is easier on the eyes than pure white)
  white: "#FFFFFF",

  // THE accent — electric cyan: buttons, the dot after the name, the ring around
  // the profile photo, coloured text, progress lines, hover borders, glows.
  cyan: "#40E0FF",

  // status (kept separate from the accent)
  ok: "#2FBF71", // "available" dot, success messages
  error: "#FF7A7A", // error messages

  // project card colours
  cobalt: "#2D4BFF",
  coral: "#E8734A",
  steel: "#8FB3C9",
  orchid: "#B84DFF",

  shadow: "#000000",
} as const;

/** CSS custom properties for the root element: { "--palette-black": "#0A0A0B", … } */
export const paletteVars = Object.fromEntries(
  Object.entries(palette).map(([k, v]) => [`--palette-${k}`, v]),
) as Record<string, string>;
