"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import * as stylex from "@stylexjs/stylex";
import { useToggleState } from "react-stately";
import { useFocusRing, useSwitch, AriaSwitchProps } from "react-aria";
import { Moon, Sun } from "feather-icons-react";

import { cookieAction } from "../actions/actions";
import { globalTokens } from "../styles/globalTokens.stylex";
import { colorTokens } from "../styles/colorTokens.stylex";

const styles = stylex.create({
  label: {
    alignItems: "center",
    backgroundColor: {
      default: colorTokens.surfacePrimary,
      ":hover": colorTokens.surfaceSecondary,
    },
    borderRadius: globalTokens.borderRadius16,
    color: {
      default: colorTokens.contentSecondary,
      ":hover": colorTokens.contentActionPrimaryHover,
    },
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    padding: "0.5rem",
  },
  focus: {
    outline: globalTokens.focusRing,
  },
});

function Toggle(props: AriaSwitchProps) {
  const state = useToggleState(props);
  const ref = React.useRef(null);
  const { inputProps } = useSwitch(props, state, ref);
  const { isFocusVisible, focusProps } = useFocusRing();

  return (
    <label
      htmlFor="dark-mode"
      aria-label="Dark Mode Toggle"
      {...stylex.props([styles.label, isFocusVisible && styles.focus])}
    >
      <input
        id="dark-mode"
        className="visually-hidden"
        {...inputProps}
        {...focusProps}
        ref={ref}
      />
      {state.isSelected ? <Sun /> : <Moon />}
    </label>
  );
}

export function DarkMode({ initialTheme }: { initialTheme: string }) {
  const [theme, setTheme] = React.useState(initialTheme);

  function handleClick() {
    document.startViewTransition(() => {
      flushSync(async () => {
        const nextTheme = theme === "light" ? "dark" : "light";

        await cookieAction(nextTheme);
        setTheme(nextTheme);
      });
    });
  }

  return <Toggle onChange={handleClick} />;
}
