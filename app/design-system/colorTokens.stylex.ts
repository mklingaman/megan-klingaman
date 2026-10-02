import * as stylex from "@stylexjs/stylex";
import { colorPrimitives } from "./colorPrimitiives.stylex";

export const colorTokens = stylex.defineVars({
  // surface
  surfacePrimary: colorPrimitives.bg,
  surfaceSecondary: colorPrimitives.surface,

  // content
  contentPrimary: colorPrimitives.text,
  contentSecondary: colorPrimitives.textSecondary,
  contentTertiary: colorPrimitives.accent,
  contentMuted: colorPrimitives.neutral500,
  contentTitle: colorPrimitives.accent300,

  // action
  contentActionPrimary: colorPrimitives.accent2,
  contentActionPrimaryHover: colorPrimitives.accent300,

  // borders
  border: colorPrimitives.divider,
  surfaceIndicator: colorPrimitives.neutral600,

  // tags
  tagAccentBg: colorPrimitives.accent800,
  tagAccentText: colorPrimitives.accent100,
  tagNeutralBg: colorPrimitives.neutral800,
  tagNeutralText: colorPrimitives.neutral100,

  // shadow
  shadowSm: colorPrimitives.shadowSm,
  shadowMd: colorPrimitives.shadowMd,
});
