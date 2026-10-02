import * as stylex from "@stylexjs/stylex";

import { colorTokens } from "./colorTokens.stylex";
import { globalTokens } from "./globalTokens.stylex";

export type TagVariant = "accent" | "neutral" | "outline";

export interface TagProps {
  children: React.ReactNode;
  variant?: TagVariant;
}

const styles = stylex.create({
  base: {
    display: "inline-flex",
    alignItems: "center",
    fontFamily: globalTokens.bodyFont,
    fontSize: "0.6875rem",
    letterSpacing: "0.02em",
    padding: "0.1875rem 0.625rem",
    borderRadius: globalTokens.borderRadiusSm,
  },
  accent: {
    backgroundColor: colorTokens.tagAccentBg,
    color: colorTokens.tagAccentText,
  },
  neutral: {
    backgroundColor: colorTokens.tagNeutralBg,
    color: colorTokens.tagNeutralText,
  },
  outline: {
    borderWidth: "0.0625rem",
    borderStyle: "solid",
    borderColor: colorTokens.contentActionPrimaryHover,
    color: colorTokens.contentActionPrimaryHover,
  },
});

export function Tag({ children, variant = "accent" }: TagProps) {
  return (
    <span {...stylex.props([styles.base, styles[variant]])}>{children}</span>
  );
}
