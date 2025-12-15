import * as stylex from '@stylexjs/stylex';
import { colorTokens } from './colorTokens.stylex';

export const breakpoints = stylex.defineConsts({
    small: "@media (min-width: 30em)",
    medium: "@media (min-width: 48em)",
    large: "@media (min-width: 64em)",
  });
  
export const globalTokens = stylex.defineVars({
    primaryFont: '"Montserrat", sans-serif',
    borderRadius8: '0.5rem',
    borderRadius16: '1rem',
    borderRadius24: '1.5rem',
    focusRing: `2px solid ${colorTokens.surfaceIndicator}`
})