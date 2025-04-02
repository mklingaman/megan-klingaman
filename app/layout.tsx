import * as stylex from "@stylexjs/stylex";

import type { Metadata } from "next";
import "./globals.css";
import { colorTokens } from "@/components/colorTokens.stylex";
import { TextLink } from "@/components/TextLink";
import { mergeStyleXProps } from "@/utilities/mergeStylexProps";

export const metadata: Metadata = {
  title: "Megan Klingaman, Front End Software Engineer",
  description: "Software engineer with a focus in UI and accessibilty",
};

const baseStyles = stylex.create({
  base: {
    backgroundColor: colorTokens.surfacePrimary,
  },
  header: {
    textAlign: "right",
  },
  decorativeLine: {
    borderLeftWidth: "2px",
    borderLeftStyle: "solid",
    borderLeftColor: colorTokens.surfaceIndicator,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body {...stylex.props(baseStyles.base)}>
        <header
          {...mergeStyleXProps(
            stylex.props(baseStyles.header),
            "container default-padding"
          )}
        >
          <TextLink
            href="https://gitlab.com/mklink/megan-klingaman-portfolio"
            target="_blank"
          >
            Code
          </TextLink>
        </header>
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
