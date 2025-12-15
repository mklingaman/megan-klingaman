import * as stylex from "@stylexjs/stylex";

const fadeIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

export const animationStyles = stylex.create({
  fadeIn: {
    animationName: fadeIn,
    animationTimingFunction: "linear",
    animationFillMode: "forwards",
    animationTimeline: "view()",
    animationRange: "entry 25% cover 50%",
  },
});
