// ─────────────────────────────────────────────────────────────────────────────
//  THE COLOUR PALETTE — change the values here and the whole site follows.
//  These become CSS variables (--palette-paper, --palette-cobalt, …) on <html>;
//  globals.css maps them to roles (background, text, accent, dark sections…).
//  Nothing else in the site uses a hard-coded colour.
// ─────────────────────────────────────────────────────────────────────────────

export const palette = {
  // page
  paper: "#F0EEE9", // light page background (warm off-white)
  charcoal: "#16191D", // text on light pages
  cream: "#ECE9E3", // text on dark backgrounds
  ink: "#0F1215", // page background in dark mode
  white: "#FFFFFF",

  // sections
  slate: "#12161B", // dark sections: skills strip, gallery, selected work, footer
  night: "#0B0E13", // deepest sections: contact, mobile menu

  // accents
  cobalt: "#2D4BFF", // accent on light backgrounds
  periwinkle: "#7088FF", // accent on dark backgrounds, glows
  electric: "#4F6BFF", // send button
  mist: "#C9D6DF", // soft glow behind the hero photo, About card
  rose: "#DA7B93", // accent lines: scroll-progress lines, hover borders, underlines
  wine: "#2E151B", // buttons

  // extras
  ok: "#2FBF71", // "available" dot, success messages
  error: "#FF9A9A", // error messages
  gold: "#FFE9B8", // little lights in the contact section
  coral: "#E8734A", // project card colour
  steel: "#8FB3C9", // project card colour
  shadow: "#000000", // shadows
} as const;

/** CSS custom properties for the root element: { "--palette-paper": "#F0EEE9", … } */
export const paletteVars = Object.fromEntries(
  Object.entries(palette).map(([k, v]) => [`--palette-${k}`, v]),
) as Record<string, string>;
