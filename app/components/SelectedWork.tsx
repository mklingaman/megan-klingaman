import * as stylex from "@stylexjs/stylex";

import { Tag } from "@/app/design-system/Tag";
import { Typography } from "@/app/design-system/Typography";
import { colorTokens } from "@/app/design-system/colorTokens.stylex";
import { globalTokens } from "@/app/design-system/globalTokens.stylex";
import { mergeStyleXProps } from "../utilities/mergeStylexProps";
import { animationStyles } from "../styles/animation";

const styles = stylex.create({
  section: {
    scrollMarginTop: "2.5rem",
  },
  row: {
    padding: "1rem",
    borderRadius: globalTokens.borderRadiusMd,
    transition: "background-color .25s ease, box-shadow .25s ease",
    backgroundColor: {
      default: "transparent",
      ":hover": colorTokens.surfaceSecondary,
    },
    boxShadow: {
      default: "none",
      ":hover": colorTokens.shadowSm,
    },
  },
  rowDivider: {
    backgroundImage: `linear-gradient(to right, transparent, ${colorTokens.border} 3rem, ${colorTokens.border} calc(100% - 3rem), transparent)`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "bottom",
    backgroundSize: "100% 0.0625rem",
  },
  titleRow: {
    display: "flex",
    alignItems: "baseline",
    gap: "0.75rem",
    flexWrap: "wrap",
  },
  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.375rem",
  },
});

const WORK = [
  {
    title: "React component library",
    badge: "50+ components",
    description:
      "The shared foundation for SoFi's frontend: one accessible, themeable set of components adopted by 95% of applications. I owned the architecture, the release process, the governance model, and the docs that made teams want to use it instead of rolling their own.",
    tags: ["React", "TypeScript", "Supernova", "Dark mode"],
    divider: true,
  },
  {
    title: "Accessibility compliance & training",
    badge: "WCAG 2.2 AA",
    description:
      "A platform-wide push to AA: audits, remediation patterns baked into the library, and hands-on training so other engineers could catch issues before I did. Lighthouse scores up to 20% higher, LCP two seconds faster, CLS meaningfully improved.",
    tags: ["Audits", "ARIA", "Core Web Vitals", "Enablement"],
    divider: true,
  },
  {
    title: "New members dashboard",
    badge: "11× engagement",
    description:
      "Led frontend for the rebuilt members dashboard — surfacing the account insights people actually opened the app for, and integrating new backend services to make it load fast enough that they stayed.",
    tags: ["Next.js", "Performance", "Data viz"],
    divider: false,
  },
];

export function SelectedWork() {
  return (
    <section
      id="work"
      {...mergeStyleXProps(
        stylex.props(styles.section),
        "padding-default base-8",
      )}
    >
      <Typography id="work" as="h2" styleOf="headlineMedium">
        Selected work
      </Typography>

      {WORK.map((item) => (
        <div key={item.title} {...mergeStyleXProps(stylex.props(styles.row, animationStyles.fadeIn), "base-8")}>
          <div {...stylex.props(styles.titleRow)}>
            <Typography styleOf="headlineSmall">{item.title}</Typography>
            <Tag variant="outline">{item.badge}</Tag>
          </div>
          <Typography>{item.description}</Typography>

          <div {...stylex.props(styles.tags)}>
            {item.tags.map((tag) => (
              <Tag key={tag} variant="neutral">
                {tag}
              </Tag>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
