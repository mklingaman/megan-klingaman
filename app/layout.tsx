import * as React from "react";
import * as stylex from "@stylexjs/stylex";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Montserrat } from "next/font/google";

import { TextLink } from "@/app/components";
import { DarkMode } from "@/app/components/DarkMode";

import { colorTokens } from "./styles/colorTokens.stylex";
import "./globals.css";
import { breakpoints } from "./styles/globalTokens.stylex";

const PrimaryFont = Montserrat({
  variable: "--raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Megan Klingaman, Frontend Software Engineer",
  description: "Frontend Software Engineer with a focus in UI and accessibilty",
};

const styles = stylex.create({
  base: {
    backgroundColor: colorTokens.surfacePrimary,
    paddingBottom: "4rem",
  },
  light: {
    colorScheme: "light",
  },
  dark: {
    colorScheme: "dark",
  },
  system: {
    colorScheme: "light dark",
  },
  header: {
    alignItems: "center",
    borderColor: colorTokens.border,
    borderStyle: "solid",
    borderWidth: "1px",
    borderRadius: "10rem",
    display: "flex",
    justifyContent: "space-between",
    padding: "0.5rem 1rem",
    textAlign: "center",
  },
  menu: {
    display: "flex",
    gap: "1rem",
  },
  decorativeLine: {
    borderLeftWidth: "0.25rem",
    borderLeftStyle: "solid",
    borderLeftColor: colorTokens.surfaceIndicator,
    position: "fixed",
    bottom: 0,
  },
  decorativeLineLeft: {
    height: "25%",
    left: {
      default: "1.5rem",
      [breakpoints.medium]: "2.75rem",
    },
  },
  decorativeLineRight: {
    height: "55%",
    right: {
      default: "1.5rem",
      [breakpoints.medium]: "2.75rem",
    },
  },
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const savedTheme = (await cookies()).get("color-theme");
  const theme = savedTheme?.value || "system";

  return (
    <html
      lang="en"
      className={PrimaryFont.className}
      {...stylex.props(styles[theme as keyof typeof styles])}
    >
      <body {...stylex.props(styles.base)}>
        <div className="container padding-large">
          <header {...stylex.props(styles.header)}>
            <div {...stylex.props(styles.menu)}>
              <TextLink href="#work">Work</TextLink>
              <TextLink href="#about">About</TextLink>
              <TextLink
                href="https://www.linkedin.com/in/megan-klingaman/"
                target="_blank"
              >
                LinkenIn
              </TextLink>
            </div>

            <DarkMode initialTheme={theme} />
          </header>
        </div>

        <div
          {...stylex.props([styles.decorativeLine, styles.decorativeLineLeft])}
        />

        <main>{children}</main>

        <div
          {...stylex.props([styles.decorativeLine, styles.decorativeLineRight])}
        />
      </body>
    </html>
  );
}
