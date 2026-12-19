import * as stylex from "@stylexjs/stylex";

import { InlineLink, TextLink, Typography } from "@/app/design-system";
import { colorTokens } from "@/app/design-system/colorTokens.stylex";
import { globalTokens } from "@/app/design-system/globalTokens.stylex";
import { mergeStyleXProps } from "../utilities/mergeStylexProps";

const NAV_ITEMS = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Selected work" },
  { id: "larch", label: "Larch Woodworks" },
  // { id: "contact", label: "Get in touch" },
];

const STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "CSS",
  "StyleX",
  "Styled Components",
  "Jest",
  "Figma",
  "Supernova",
];

const styles = stylex.create({
  navLink: {
    alignItems: "center",
    borderRadius: globalTokens.borderRadiusMd,
    color: {
      default: colorTokens.contentActionPrimary,
      ":focus-visible": colorTokens.contentActionPrimaryHover,
      ":hover": colorTokens.contentActionPrimaryHover,
      ":active": colorTokens.contentActionPrimary,
    },
    display: "flex",
    gap: "0.75rem",
    fontFamily: globalTokens.bodyFont,
    fontSize: "1rem",
    letterSpacing: "0.1em",
    outline: {
      ":focus-visible": globalTokens.focusRing,
    },
    padding: "0.5rem 0.75rem",
    textTransform: "uppercase",
    textDecoration: "none",
    transition: "color .2s",
  },
  navBar: {
    width: "1.625rem",
    height: "0.0625rem",
    backgroundColor: colorTokens.surfaceIndicator,
    transition: "width .25s ease, background-color .25s ease",
  },
  eyebrow: {
    color: colorTokens.contentActionPrimaryHover,
  },
  actionsFlex: {
    display: "flex",
    flexWrap: "wrap",
    gap: "1.5rem",
  },
});

export function Sidebar() {
  return (
    <div className="base-52">
      <section {...mergeStyleXProps(stylex.props(), "base-8")}>
        <Typography as="h1" styleOf="headlineXLarge">
          Megan Klingaman
        </Typography>
        <Typography styleOf="bodySubtitle">
          Frontend Engineer, <br />
          <Typography as="span" styleOf="eyebrow">
            {" "}
            with a passion for CSS and accessibility
          </Typography>
        </Typography>
      </section>

      <nav>
        {NAV_ITEMS.map(({ id, label }) => (
          <a
            key={id}
            data-spy={id}
            href={`#${id}`}
            {...stylex.props(styles.navLink)}
          >
            <span data-spy-bar {...stylex.props(styles.navBar)} />
            {label}
          </a>
        ))}
      </nav>

      <section id="about" {...mergeStyleXProps(stylex.props(), "base-16")}>
        <Typography as="h2" styleOf="headlineMedium" xstyle={styles.eyebrow}>
          About
        </Typography>
        <Typography>
          I started in print — laying out weekly newspaper ads — and the habits
          stuck: type that behaves, grids that hold, details that survive the
          last-minute change. Design school became web design, web design became
          engineering.
        </Typography>
        <Typography>
          Away from the keyboard I&apos;m usually in the shop —{" "}
          <InlineLink href="#larch">Larch Woodworks</InlineLink> or working with
          my horses. I love being outdoors, whether that's hiking, riding or
          soaking up the sun.
        </Typography>
      </section>

      <nav {...stylex.props(styles.actionsFlex)}>
        <TextLink variant="primary" href="mailto:meganklingaman@pm.me">
          Email me
        </TextLink>
        <TextLink
          variant="secondary"
          href="https://linkedin.com/in/megan-klingaman/"
          target="_blank"
          rel="noopener"
        >
          LinkedIn
        </TextLink>

        <TextLink
          variant="secondary"
          href="https://github.com/meganklingaman"
          target="_blank"
          rel="noopener"
        >
          GitHub
        </TextLink>
        <TextLink
          variant="ghost"
          href="/Megan-Klingaman-Resume.pdf"
          target="_blank"
          rel="noopener"
        >
          Résumé
        </TextLink>
      </nav>
    </div>
  );
}
