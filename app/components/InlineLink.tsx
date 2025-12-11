import * as stylex from "@stylexjs/stylex";
import { Slot, Slottable } from "@radix-ui/react-slot";

import { textTokens, TextTokenTypes } from "../styles/textTokens.stylex";
import { colorTokens } from "../styles/colorTokens.stylex";
import { globalTokens } from "../styles/globalTokens.stylex";

export interface InlineLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean;
  children: React.ReactNode;
  styleOf?: TextTokenTypes;
}

export const inlineLinkStyles = stylex.create({
  base: {
    color: {
      default: colorTokens.contentLinkPrimary,
      ":focus-visible": colorTokens.contentLinkPrimaryHover,
      ":hover": colorTokens.contentLinkPrimaryHover,
      ":active": colorTokens.contentLinkPrimaryHover,
    },
    cursor: "pointer",
    outline: {
      ":focus-visible": globalTokens.focusRing,
      ":hover": "none",
      ":active": "none",
    },
    padding: "0.25rem",
  },
});

export function InlineLink({
  asChild,
  children,
  styleOf = "bodyMedium",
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
      ])}
    >
      <Slottable>{children}</Slottable>
      {target === "_blank" && (
        <span className="visually-hidden">, opens in a new window</span>
      )}
    </Element>
  );
}
