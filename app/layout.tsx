import * as stylex from "@stylexjs/stylex";
import type { Metadata } from "next";
import { Forum, Raleway } from "next/font/google";

import { colorTokens } from "./design-system/colorTokens.stylex";
import "./globals.css";

const PrimaryFont = Forum({
  variable: "--forum",
  weight: ["400"],
  subsets: ["latin"],
});

const BodyFont = Raleway({
  variable: "--raleway",
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Megan Klingaman, Frontend Software Engineer",
  description:
    "Frontend Software Engineer building accessible interfaces and the component libraries they stand on.",
};

const styles = stylex.create({
  base: {
    backgroundColor: colorTokens.surfacePrimary,
    color: colorTokens.contentPrimary,
    colorScheme: "dark",
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${PrimaryFont.className} ${BodyFont.className}`}>
      <body {...stylex.props(styles.base)}>{children}</body>
    </html>
  );
}
