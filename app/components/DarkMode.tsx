"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { Toggle, type ToggleProps } from "@base-ui/react/toggle";
import {
  ToggleGroup,
  type ToggleGroupProps,
} from "@base-ui/react/toggle-group";
import * as stylex from "@stylexjs/stylex";
import { useFocusRing } from "react-aria";
import { Moon, Sun, Server } from "feather-icons-react";

import { cookieAction } from "../actions/actions";
import { globalTokens } from "../design-system/globalTokens.stylex";
import { colorTokens } from "../design-system/colorTokens.stylex";

const styles = stylex.create({
  toggleGroup: {
    display: "flex",
    gap: "0.25rem",
  },
  toggleButton: {
    borderRadius: "50%",
    borderWidth: 0,
    alignItems: "center",
    backgroundColor: {
      default: colorTokens.surfacePrimary,
      ":hover": colorTokens.surfaceIndicator,
      ":is([data-pressed])": colorTokens.surfaceSecondary,
    },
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

interface ButtonToggleProps extends ToggleProps<string> {
  label: string;
}

function ButtonToggle({
  children,
  value,
  label,
  pressed,
  ...props
}: ButtonToggleProps) {
  const { isFocusVisible, focusProps } = useFocusRing();
  return (
    <Toggle
      aria-label={label}
      value={value}
      {...stylex.props([styles.toggleButton, isFocusVisible && styles.focus])}
      {...focusProps}
      {...props}
    >
      {children}
    </Toggle>
  );
}

function ThemeToggle({ ...props }: ToggleGroupProps<string>) {
  return (
    <ToggleGroup {...stylex.props(styles.toggleGroup)} {...props}>
      <ButtonToggle label="Light Mode" value="light">
        <Sun />
      </ButtonToggle>
      <ButtonToggle label="Dark Mode" value="dark">
        <Moon />
      </ButtonToggle>
      <ButtonToggle label="System Mode" value="system">
        <Server />
      </ButtonToggle>
    </ToggleGroup>
  );
}

export function DarkMode() {
  function handleClick(value: string[]) {
    const newTheme = value[0];
    document.startViewTransition(() => {
      flushSync(() => {
        cookieAction(newTheme);
      });
    });
  }

  return <ThemeToggle onValueChange={handleClick} />;
}
