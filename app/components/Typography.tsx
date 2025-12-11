import * as stylex from "@stylexjs/stylex";
import { textTokens, TextTokenTypes } from "../styles/textTokens.stylex";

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
  styleOf?: TextTokenTypes;
};

export function Typography({
  as,
  children,
  styleOf = "bodyMedium",
  ...props
}: TypographyProps) {
  const Element = as || "p";
  return (
    <Element
      {...props}
      {...stylex.props([textTokens.base, textTokens[styleOf]])}
    >
      {children}
    </Element>
  );
}
