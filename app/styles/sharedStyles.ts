import * as stylex from "@stylexjs/stylex";
import { colorTokens } from "./colorTokens.stylex";

export const shareStyles = stylex.create({
  divider: {
    borderColor: colorTokens.surfaceIndicator,
    width: "45%",
    marginLeft: "auto",
    marginRight: "auto",
  },
});
