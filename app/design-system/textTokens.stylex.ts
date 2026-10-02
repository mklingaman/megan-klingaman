import * as stylex from "@stylexjs/stylex";

import { colorTokens } from "./colorTokens.stylex";
import { globalTokens } from "./globalTokens.stylex";

export const textTokens = stylex.create({
  base: {
    fontFamily: globalTokens.bodyFont,
    color: colorTokens.contentPrimary,
    lineHeight: 1.5,
  },
  headlineXLarge: {
    color: colorTokens.contentTitle,
    fontFamily: globalTokens.primaryFont,
    fontSize: "2.75rem",
    fontWeight: 700,
    letterSpacing: "0.04em",
  },
  headlineLarge: {
    color: colorTokens.contentTitle,
    fontFamily: globalTokens.primaryFont,
    fontSize: "2rem",
    fontWeight: 700,
  },
  headlineMedium: {
    color: colorTokens.contentTitle,
    fontFamily: globalTokens.primaryFont,
    fontSize: "1.75rem",
    fontWeight: 700,
  },
  headlineSmall: {
    fontSize: "1.125rem",
    fontWeight: 700,
  },
  eyebrow: {
    color: colorTokens.contentMuted,
    fontSize: "0.975rem",
    fontWeight: 500,
    letterSpacing: "0.08em",
  },
  meta: {
    color: colorTokens.contentMuted,
    fontSize: "0.75rem",
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  bodySubtitle: {
    color: colorTokens.contentTertiary,
    fontSize: "1.5rem",
    fontWeight: 400,
    },
  bodySmall: {
    fontSize: "0.875rem",
    fontWeight: 400,
  },
  bodyMedium: {
    fontSize: "1.125rem",
    fontWeight: 400,
  },
  body: {
    fontSize: "1rem",
    fontWeight: 400,
  },
  bodySecondary: {
    color: colorTokens.contentSecondary,
    fontSize: "1rem",
    fontWeight: 400,
  },
  bodyLarge: {
    fontSize: "1.25rem",
    fontWeight: 400,
  },
  list: {
    marginBlockStart: 0,
    marginBlockEnd: 0,
    marginLeft: "1.125rem",
    padding: 0,
  },
});

export type TextTokenTypes =
  | "headlineXLarge"
  | "headlineLarge"
  | "headlineMedium"
  | "headlineSmall"
  | "eyebrow"
  | "meta"
  | "bodySubtitle"
  | "bodySmall"
  | "bodyMedium"
  | "body"
  | "bodySecondary"
  | "bodyLarge"
  | "list";
