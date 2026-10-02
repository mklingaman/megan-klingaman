import * as stylex from "@stylexjs/stylex";

import { colorTokens } from "./colorTokens.stylex";
import { globalTokens } from "./globalTokens.stylex";

export type TextLinkVariant = "primary" | "secondary" | "ghost";

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  variant?: TextLinkVariant;
}

const styles = stylex.create({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.375rem",
    cursor: "pointer",
    textDecoration: "none",
    fontFamily: globalTokens.primaryFont,
    fontWeight: 700,
    fontSize: "1rem",
    lineHeight: 1.5,
    letterSpacing: "0.04em",
    color: colorTokens.contentPrimary,
    backgroundColor: "transparent",
    borderWidth: "0.0625rem",
    borderStyle: "solid",
    borderColor: "transparent",
    padding: "0.4rem 0.65rem",
    borderRadius: globalTokens.borderRadiusMd,
    outline: {
      ":focus-visible": globalTokens.focusRing,
    },
  },
  primary: {
    color: colorTokens.contentActionPrimaryHover,
    borderColor: colorTokens.contentActionPrimaryHover,
    backgroundColor: {
      default: "transparent",
      ":hover": "color-mix(in srgb, currentColor 12%, transparent)",
      ":active": "color-mix(in srgb, currentColor 22%, transparent)",
    },
  },
  secondary: {
    borderColor: colorTokens.border,
    backgroundColor: {
      default: "transparent",
      ":hover": "color-mix(in srgb, currentColor 7%, transparent)",
      ":active": "color-mix(in srgb, currentColor 14%, transparent)",
    },
  },
  ghost: {
    color: colorTokens.contentActionPrimaryHover,
    padding: "0.2rem",
    backgroundColor: {
      default: "transparent",
      ":hover": "color-mix(in srgb, currentColor 10%, transparent)",
      ":active": "color-mix(in srgb, currentColor 18%, transparent)",
    },
  },
});

export function TextLink({
  children,
  variant = "secondary",
  target,
  ...props
}: TextLinkProps) {
  return (
    <a
      target={target}
      {...props}
      {...stylex.props([styles.base, styles[variant]])}
    >
      {children}
      {target === "_blank" && (
        <span className="visually-hidden">, opens in a new window</span>
      )}
    </a>
  );
}
