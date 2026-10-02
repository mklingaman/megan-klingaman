import * as stylex from "@stylexjs/stylex";
import { Slot, Slottable } from "@radix-ui/react-slot";

import { textTokens, TextTokenTypes } from "./textTokens.stylex";
import { colorTokens } from "./colorTokens.stylex";
import { globalTokens } from "./globalTokens.stylex";

export interface InlineLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  asChild?: boolean;
  children: React.ReactNode;
  styleOf?: TextTokenTypes;
}

export const inlineLinkStyles = stylex.create({
  base: {
    borderRadius: globalTokens.borderRadiusSm,
    color: {
      default: colorTokens.contentActionPrimary,
      ":focus-visible": colorTokens.contentActionPrimaryHover,
      ":hover": colorTokens.contentActionPrimaryHover,
      ":active": colorTokens.contentActionPrimary,
    },
    cursor: "pointer",
    textDecoration: "none",
    outline: {
      ":focus-visible": globalTokens.focusRing,
      ":hover": "none",
      ":active": "none",
    },
  },
});

export function InlineLink({
  asChild,
  children,
  styleOf = "body",
  target,
  ...props
}: InlineLinkProps) {
  const Element = asChild ? Slot : "a";
  return (
    <Element
      target={target}
      {...props}
      {...stylex.props([textTokens[styleOf], inlineLinkStyles.base])}
    >
      <Slottable>{children}</Slottable>
      {target === "_blank" && (
        <span className="visually-hidden">, opens in a new window</span>
      )}
    </Element>
  );
}
