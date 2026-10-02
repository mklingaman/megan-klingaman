import * as stylex from "@stylexjs/stylex";
import Image from "next/image";

import { TextLink, Typography } from "@/app/design-system";
import { colorTokens } from "@/app/design-system/colorTokens.stylex";
import { globalTokens } from "@/app/design-system/globalTokens.stylex";
import { animationStyles } from "@/app/styles/animation";
import Larch2 from "@/public/Larch2.webp";
import { mergeStyleXProps } from "../utilities/mergeStylexProps";

const styles = stylex.create({
  card: {
    backgroundColor: colorTokens.surfaceSecondary,
    borderRadius: globalTokens.borderRadiusMd,
    padding: "1.75rem",
    boxShadow: colorTokens.shadowSm,
  },
});

export function Larch() {
  return (
    <section
      id="larch"
      {...mergeStyleXProps(
        stylex.props(animationStyles.fadeIn),
        "padding-default base-32",
      )}
    >
      <Typography as="h2" styleOf="headlineMedium">
        Off the clock — Larch Woodworks
      </Typography>

      <div {...mergeStyleXProps(stylex.props(styles.card), "base-16")}>
        <Typography as="h2" styleOf="headlineSmall">
          A design system you can put your coffee on.
        </Typography>
        <Typography>
          Larch Woodworks is a custom furniture and interior design studio.
          Live-edge slabs, mixed material and hand-rubbed oil finishes — unique
          pieces made to order.
        </Typography>
        <Typography>
          It&apos;s the same job as the day job, honestly. Start with a
          conversation, understand the constraints of the actual space, choose
          materials that will still hold up in twenty years, and sweat the
          joinery nobody will ever look at.
        </Typography>
        <Typography>
          It also keeps me close to the craft side of this work — proportion,
          grain, the difference between fine and nearly fine.
        </Typography>

        <div>
          <Image src={Larch2} alt="Larch Woodworks" />
        </div>

        <TextLink
          variant="primary"
          href="https://larchwoodworks.com/"
          target="_blank"
          rel="noopener"
        >
          Visit larchwoodworks.com ↗
        </TextLink>
      </div>
    </section>
  );
}
