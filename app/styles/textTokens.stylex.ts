import * as stylex from "@stylexjs/stylex";

import { colorTokens } from "./colorTokens.stylex";
import { globalTokens } from "./globalTokens.stylex";

export const textTokens = stylex.create({
  base: {
    color: colorTokens.contentPrimary,
    fontFamily: globalTokens.primaryFont,
    lineHeight: 1.5,
    letterSpacing: 0.12,
  },
  headlineLarge: {
    fontSize: "2.5rem",
    fontWeight: 700,
  },
  headlineMedium: {
    fontSize: "1.875rem",
    fontWeight: 700,
  },
  bodyLarge: {
    fontSize: "1.25rem",
    fontWeight: 500,
  },
  bodyMedium: {
    fontSize: "1rem",
    fontWeight: 500,
  },
  bodySmall: {
    fontSize: "0.875rem",
    fontWeight: 500,
  },
});

export type TextTokenTypes =
  | "headlineLarge"
  | "headlineMedium"
  | "bodyLarge"
  | "bodyMedium"
  | "bodySmall";
