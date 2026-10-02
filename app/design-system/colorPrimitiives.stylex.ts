import * as stylex from "@stylexjs/stylex";

export const colorPrimitives = stylex.defineVars({
  /** Base */
  bg: "#0b222d",
  surface: "#091d26",
  text: "#fbf5f2",
  textSecondary: "#e4d4d0",
  accent: "#d99b7f",
  accent2: "#a56f63",
  divider: "color-mix(in srgb, #e9e9ed 16%, transparent)",

  /** Neutral ramp */
  neutral100: "#f3f5fe",
  neutral200: "#e4e7f5",
  neutral300: "#cfd3e5",
  neutral400: "#b2b6ca",
  neutral500: "#9397ab",
  neutral600: "#75798c",
  neutral700: "#595d6c",
  neutral800: "#3f424d",
  neutral900: "#292b31",

  /** Accent ramp */
  // accent100: "#f5f4ff",
  // accent200: "#e7e5fe",
  // accent300: "#d2cefd",
  // accent400: "#b5abfc",
  // accent500: "#968ae0",
  // accent600: "#796cbf",
  // accent700: "#5d5294",
  // accent800: "#423a6a",
  // accent900: "#2b2741",
  accent100: "#e7eaec",
  accent200: "#cfd6d9",
  accent300: "#b7c1c6",
  accent400: "#9facb3",
  accent500: "#8798a0",
  accent600: "#6f838c",
  accent700: "#576e79",
  accent800: "#3f5966",
  accent900: "#274553",

  /** Shadows */
  shadowSm: "0 0 0 0.0625rem #3f424d",
  shadowMd: "0 0 0 0.0625rem #595d6c, 0 0.375rem 1.125rem rgba(0,0,0,0.55)",
});
