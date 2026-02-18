import * as stylex from "@stylexjs/stylex";
import { colorPrimitives } from "./colorPrimitiives.stylex";

export const colorTokens = stylex.defineVars({
  // surface
  surfacePrimary: `light-dark(${colorPrimitives.primary0} , ${colorPrimitives.blue100})`,
  surfaceSecondary: `light-dark(${colorPrimitives.green20}, ${colorPrimitives.blue40})`,
  surfaceInput: `light-dark(${colorPrimitives.green10}, ${colorPrimitives.blue80})`,
  surfaceOpacity: `light-dark(${colorPrimitives.green20_66}, ${colorPrimitives.blue80_66})`,
  // content
  contentPrimary: `light-dark(${colorPrimitives.blue110}, ${colorPrimitives.green10})`,
  contentSecondary: `light-dark(${colorPrimitives.blue90}, ${colorPrimitives.blue10})`,
  contentActionPrimary: `light-dark(${colorPrimitives.primary50}, ${colorPrimitives.primary0})`,
  contentActionPrimaryHover: `light-dark(${colorPrimitives.blue110}, ${colorPrimitives.green30})`,
  //
  border: `light-dark(${colorPrimitives.primary20}, ${colorPrimitives.primary20})`,
  borderInput: `light-dark(${colorPrimitives.primary50}, ${colorPrimitives.primary0})`,
  surfaceIndicator: `light-dark(${colorPrimitives.green30}, ${colorPrimitives.primary30})`,
});
