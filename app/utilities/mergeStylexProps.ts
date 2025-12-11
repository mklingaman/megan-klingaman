import * as stylex from '@stylexjs/stylex';
import { clsx } from 'clsx';

export function mergeStyleXProps(
    xstyle: ReturnType<typeof stylex.props>,
    className?: string,
) {
    return {
        className: clsx(className, xstyle.className),
        style: xstyle.style,
    }
}