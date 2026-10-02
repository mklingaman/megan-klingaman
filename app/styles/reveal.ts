import * as stylex from "@stylexjs/stylex";

export const revealStyles = stylex.create({
  base: {
    opacity: 0,
    transform: "translateY(0.875rem)",
    transition: "opacity .6s ease, transform .6s ease",
  },
});
