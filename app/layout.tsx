import * as React from "react";
import * as stylex from "@stylexjs/stylex";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Montserrat } from 'next/font/google'

import { TextLink } from "@/app/components";
import { DarkMode } from "@/app/components/DarkMode";

import { colorTokens } from "./styles/colorTokens.stylex";
import "./globals.css";

const PrimaryFont = Montserrat({
  variable: "--raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Megan Klingaman, Frontend Software Engineer",
  description: "Frontend Software Engineer with a focus in UI and accessibilty",
};

const baseStyles = stylex.create({
  base: {
    backgroundColor: colorTokens.surfacePrimary,
    paddingTop: "4rem",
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
    display: 'flex',
    gap: '1rem'
  },
  decorativeLine: {
    borderLeftWidth: "2px",
    borderLeftStyle: "solid",
    borderLeftColor: colorTokens.border,
    position: "fixed",
    bottom: 0,
  },
  decorativeLineLeft: {
    height: "25%",
    left: "2.75rem",
  },
  decorativeLineRight: {
    height: "55%",
    right: "2.75rem",
  },
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const savedTheme = (await cookies()).get("color-theme");
  const theme = savedTheme?.value || "dark";

  const themeColors = theme === "light" ? "light" : "dark";

  return (
    <html
      lang="en"
      className={PrimaryFont.className}
      {...stylex.props(baseStyles[themeColors])}
    >
      <body {...stylex.props(baseStyles.base)}>
        <div className="container padding-default">
          <header {...stylex.props(baseStyles.header)}>
            <div {...stylex.props(baseStyles.menu)}>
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
          {...stylex.props([
            baseStyles.decorativeLine,
            baseStyles.decorativeLineLeft,
          ])}
        />

        {children}

        <div
          {...stylex.props([
            baseStyles.decorativeLine,
            baseStyles.decorativeLineRight,
          ])}
        />
      </body>
    </html>
  );
}
