import * as stylex from "@stylexjs/stylex";
import { Slot, Slottable } from "@radix-ui/react-slot";

import { textTokens, TextTokenTypes } from "../styles/textTokens.stylex";
import { colorTokens } from "../styles/colorTokens.stylex";
import { globalTokens } from "../styles/globalTokens.stylex";

export interface InlineLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean;
  children: React.ReactNode;
  noUnderline?: boolean;
  styleOf?: TextTokenTypes;
}

export const inlineLinkStyles = stylex.create({
  base: {
    borderRadius: globalTokens.borderRadius8,
    color: {
      default: colorTokens.contentActionPrimary,
      ":focus-visible": colorTokens.contentActionPrimaryHover,
      ":hover": colorTokens.contentActionPrimaryHover,
      ":active": colorTokens.contentActionPrimary,
    },
    cursor: "pointer",
    fontWeight: 500,
    outline: {
      ":focus-visible": globalTokens.focusRing,
      ":hover": "none",
      ":active": "none",
    },
    padding: "0.25rem",
  },
  noUnderline: {
    textDecoration: "none",
  },
});

export function InlineLink({
  asChild,
  children,
  noUnderline,
  styleOf = "body",
  target,
  ...props
}: InlineLinkProps) {
  const Element = asChild ? Slot : "a";
  return (
    <Element
      target={target}
      {...props}
      {...stylex.props([
        textTokens.base,
        textTokens[styleOf],
        inlineLinkStyles.base,
        noUnderline && inlineLinkStyles.noUnderline,
      ])}
    >
      <Slottable>{children}</Slottable>
      {target === "_blank" && (
        <span className="visually-hidden">, opens in a new window</span>
      )}
    </Element>
  );
}
