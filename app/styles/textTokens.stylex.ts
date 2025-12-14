import * as stylex from "@stylexjs/stylex";

import { colorTokens } from "./colorTokens.stylex";
import { globalTokens } from "./globalTokens.stylex";

export const textTokens = stylex.create({
  base: {
    fontFamily: globalTokens.primaryFont,
    color: colorTokens.contentPrimary,
    lineHeight: 1.5,
  },
  headlineOne: {
    fontSize: "clamp(1.75rem, calc(8vw - 2rem), 2.25rem)",
    fontWeight: 700,
  },
  headlineTwo: {
    fontSize: "clamp(1.5rem, calc(8vw - 1rem), 1.875rem)",
    fontWeight: 500,
  },
  headlineThree: {
    color: colorTokens.contentSecondary,
    fontSize: "clamp(1.5rem, calc(8vw - 1rem), 1.75rem)",
    fontWeight: 500,
  },
  headlineFour: {
    fontSize: "clamp(1.25rem, calc(8vw - 1rem), 1.5rem)",
    fontWeight: 400,
  },
  headlineFive: {
    color: colorTokens.contentSecondary,
    fontSize: "clamp(1.25rem, calc(8vw - 1rem), 1.5rem)",
    fontWeight: 400,
  },
  bodySmall: {
    fontSize: "0.875rem",
    fontWeight: 400,
  },
  body: {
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
    marginLeft: "0.875rem",
    padding: 0,
  },
});

export type TextTokenTypes =
| "headlineOne"
| "headlineTwo"
| "headlineThree"
| "headlineFour"
| "headlineFive"
| "bodySmall"
| "body"
| "bodyLarge"
| "list";
