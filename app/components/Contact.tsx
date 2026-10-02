import * as stylex from "@stylexjs/stylex";

import { TextLink, Typography } from "@/app/design-system";
import { colorTokens } from "@/app/design-system/colorTokens.stylex";
import { revealStyles } from "@/app/styles/reveal";

const styles = stylex.create({
  section: {
    scrollMarginTop: "2.5rem",
    padding: "0 0 5.5rem",
  },
  heading: {
    color: colorTokens.contentActionPrimaryHover,
    marginBottom: "1.25rem",
  },
  title: {
    fontSize: "clamp(1.75rem, 3.6vw, 2.625rem)",
    maxWidth: "17ch",
    marginBottom: "1.125rem",
  },
  intro: {
    color: colorTokens.contentTertiary,
    maxWidth: "52ch",
    marginBottom: "1.625rem",
  },
  actions: {
    display: "flex",
    gap: "0.5rem",
    flexWrap: "wrap",
    marginBottom: "2.75rem",
  },
  footnote: {
    color: colorTokens.contentSecondary,
  },
});

export function Contact() {
  return (
    <section id="contact" {...stylex.props(styles.section)}>
      <Typography as="h2" styleOf="headlineMedium" xstyle={[styles.heading]}>
        Get in touch
      </Typography>
      <Typography as="h2" styleOf="headlineMedium" xstyle={[styles.title]}>
        Let&apos;s build something durable.
      </Typography>
      <Typography styleOf="bodyLarge" xstyle={[styles.intro]}>
        I&apos;m looking for a frontend or design-systems role where
        accessibility isn&apos;t a ticket at the end of the sprint. If
        that&apos;s the team you&apos;re building, I&apos;d love to hear about
        it.
      </Typography>
      <div {...stylex.props(styles.actions)}>
        <TextLink variant="primary" href="mailto:megan.klingaman@gmail.com">
          megan.klingaman@gmail.com
        </TextLink>
        <TextLink variant="secondary" href="tel:+14066030965">
          +1 (406) 603-0965
        </TextLink>
        <TextLink
          variant="secondary"
          href="https://linkedin.com/in/megan-klingaman/"
          target="_blank"
          rel="noopener"
        >
          LinkedIn
        </TextLink>
      </div>
      <Typography styleOf="bodySmall" xstyle={styles.footnote}>
        Built by hand with Next.js, React and StyleX.
      </Typography>
    </section>
  );
}
