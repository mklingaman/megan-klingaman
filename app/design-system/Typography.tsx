import * as stylex from "@stylexjs/stylex";
import { textTokens, TextTokenTypes } from "./textTokens.stylex";

export type TypographyProps = {
  as?:
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "p"
    | "ol"
    | "ul"
    | "li"
    | "span";
  children: React.ReactNode;
  id?: string;
  styleOf?: TextTokenTypes;
  xstyle?: stylex.StyleXStyles;
  [dataAttr: `data-${string}`]: unknown;
};

export function Typography({
  as,
  children,
  styleOf = "body",
  xstyle,
  ...props
}: TypographyProps) {
  const Element = as || "p";
  return (
    <Element
      {...props}
      {...stylex.props([textTokens.base, textTokens[styleOf], xstyle])}
    >
      {children}
    </Element>
  );
}
