import * as stylex from '@stylexjs/stylex';
import { colorPrimitives } from './colorPrimitiives.stylex';

export const colorTokens = stylex.defineVars({
    surfacePrimary: colorPrimitives.dark200,
    contentPrimary: colorPrimitives.white,
    contentLinkPrimary: colorPrimitives.light200,
    contentLinkPrimaryHover: colorPrimitives.light400,
    surfaceIndicator: colorPrimitives.lightAccent100,
})