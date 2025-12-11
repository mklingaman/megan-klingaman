import * as stylex from "@stylexjs/stylex";
import { Slot, Slottable } from "@radix-ui/react-slot";

import { textTokens, TextTokenTypes } from "../styles/textTokens.stylex";
import { colorTokens } from "../styles/colorTokens.stylex";
import { globalTokens } from "../styles/globalTokens.stylex";

export interface TextLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean;
  children: React.ReactNode;
  styleOf?: TextTokenTypes;
}

export const textLinkStyles = stylex.create({
  base: {
    color: {
      default: colorTokens.contentLinkPrimary,
      ":focus-visible": colorTokens.contentLinkPrimaryHover,
      ":hover": colorTokens.contentLinkPrimaryHover,
      ":active": colorTokens.contentLinkPrimaryHover,
    },
    textDecoration: {
      default: "none",
      ":hover": "underline",
    },
    cursor: "pointer",
    outline: {
      ":focus-visible": globalTokens.focusRing,
      ":hover": "none",
      ":active": "none",
    },
    padding: "0.25rem 0.5rem",
  },
});

export function TextLink({
  asChild,
  children,
  styleOf = "bodyLarge",
  target,
  ...props
}: TextLinkProps) {
  const Element = asChild ? Slot : "a";
  return (
    <Element
      target={target}
      {...props}
      {...stylex.props([
        textTokens.base,
        textTokens[styleOf],
        textLinkStyles.base,
      ])}
    >
      <Slottable>{children}</Slottable>
      {target === "_blank" && (
        <span className="visually-hidden">, opens in a new window</span>
      )}
    </Element>
  );
}
