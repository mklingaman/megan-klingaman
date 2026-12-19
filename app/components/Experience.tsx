import * as stylex from "@stylexjs/stylex";

import { Tag } from "@/app/design-system/Tag";
import { Typography } from "@/app/design-system/Typography";
import { colorTokens } from "@/app/design-system/colorTokens.stylex";
import { globalTokens } from "@/app/design-system/globalTokens.stylex";
import { revealStyles } from "@/app/styles/reveal";
import { mergeStyleXProps } from "../utilities/mergeStylexProps";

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
  company: {
    color: colorTokens.contentTertiary,
  },
  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.375rem",
  },
});

export function Experience() {
  return (
    <section
      id="experience"
      {...mergeStyleXProps(
        stylex.props(styles.section),
        "padding-default base-8",
      )}
    >
      <Typography as="h2" styleOf="headlineMedium">
        Experience
      </Typography>

      <article {...mergeStyleXProps(stylex.props(styles.row), "base-16")}>
        <div className="base-8">
          <Typography as="h3" styleOf="bodyMedium">
            Senior Software Engineer · SoFi
          </Typography>
          <Typography styleOf="meta">Dec 2016 — Nov 2025</Typography>
        </div>
        <Typography styleOf="bodySecondary">
          Part of the frontend core team that built the company's first
          component library and design system alongside the design team. I later
          led two major revisions of the library and worked through five
          iterations of the design system with design. Alongside that, I worked
          cross-functionally with engineers, designers, and product on the
          member and lending teams to implement UI changes — building new
          dashboards, modernizing existing code, and consolidating UI repos.
        </Typography>
        <div {...stylex.props(styles.tags)}>
          <Tag>React</Tag>
          <Tag>TypeScript</Tag>
          <Tag>StyleX</Tag>
          <Tag>Styled Components</Tag>
          <Tag>CSS/HTML</Tag>
          <Tag>WCAG 2.2 AA</Tag>
        </div>
      </article>

      <article {...mergeStyleXProps(stylex.props(styles.row), "base-16")}>
        <div className="base-8">
          <Typography as="h3" styleOf="bodyMedium">
            Web Developer · Abbi Media
          </Typography>
          <Typography styleOf="meta">Nov 2013 — Nov 2016</Typography>
        </div>
        <Typography styleOf="bodySecondary">
          Designed and launched everything from WordPress e-commerce sites to
          static HTML builds, averaging 90% client satisfaction, while also
          handling support, maintenance, and promotional materials — including
          print production — across client engagements.
        </Typography>
        <div {...stylex.props(styles.tags)}>
          <Tag>WordPress</Tag>
          <Tag>HTML/CSS</Tag>
          <Tag>Print Design</Tag>
        </div>
      </article>

      <article {...mergeStyleXProps(stylex.props(styles.row), "base-16")}>
        <div className="base-8">
          <Typography as="h3" styleOf="bodyMedium">
            Advertising &amp; Design · Choteau Acantha
          </Typography>
          <Typography styleOf="meta">Jun 2010 — Nov 2013</Typography>
        </div>
        <Typography styleOf="bodySecondary">
          Weekly advertising design and production along with implementing Adobe
          InDesign as the primary tool. I also migrated the paper's website to
          TownNews' Blox CMS with zero downtime and trained the staff on it.
        </Typography>
        <div {...stylex.props(styles.tags)}>
          <Tag>InDesign</Tag>
          <Tag>CMS migration</Tag>
          <Tag>Advertising</Tag>
        </div>
      </article>
    </section>
  );
}
