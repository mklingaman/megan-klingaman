import * as stylex from "@stylexjs/stylex";
import { colorTokens } from "./colorTokens.stylex";

export const breakpoints = stylex.defineConsts({
  small: "@media (min-width: 30em)",
  medium: "@media (min-width: 48em)",
  large: "@media (min-width: 64em)",
});

export const globalTokens = stylex.defineVars({
  primaryFont: '"Forum", serif',
  bodyFont: '"Raleway", sans-serif',
  borderRadiusSm: "0.25rem",
  borderRadiusMd: "0.5rem",
  borderRadiusLg: "0.875rem",
  focusRing: `0.125rem solid ${colorTokens.contentActionPrimary}`,
});
