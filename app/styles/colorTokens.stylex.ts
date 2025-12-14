import * as stylex from "@stylexjs/stylex";
import { colorPrimitives } from "./colorPrimitiives.stylex";

export const colorTokens = stylex.defineVars({
  // surface
  surfacePrimary: `light-dark(${colorPrimitives.light10} , ${colorPrimitives.dark10})`,
  surfaceSecondary: `light-dark(${colorPrimitives.light20}, ${colorPrimitives.darkTonal10})`,
  surfaceInput: `light-dark(${colorPrimitives.light10}, ${colorPrimitives.dark10})`,
  // content
  contentPrimary: `light-dark(${colorPrimitives.dark10}, ${colorPrimitives.light10})`,
  contentSecondary: `light-dark(${colorPrimitives.dark30}, ${colorPrimitives.light30})`,
  contentActionPrimary: `light-dark(${colorPrimitives.dark30}, ${colorPrimitives.light20})`,
  contentActionPrimaryHover: `light-dark(${colorPrimitives.dark40}, ${colorPrimitives.light40})`,
  //
  border: `light-dark(${colorPrimitives.lightTonal40}, ${colorPrimitives.dark60})`,
  borderInput: `light-dark(${colorPrimitives.light20}, ${colorPrimitives.dark30})`,
  surfaceIndicator:  `light-dark(${colorPrimitives.lightTonal20}, ${colorPrimitives.darkTonal60})`,
});
