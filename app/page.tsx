import * as stylex from "@stylexjs/stylex";
import Image from "next/image";

import { InlineLink, Typography } from "@/app/components";
import { mergeStyleXProps } from "@/app/utilities";
import Larch from "@/public/LarchWoodworks.jpg";
import NextLogo from "@/public/nextjs.svg";
import ConvexLogo from "@/public/convex.svg";
import StyleXLogo from "@/public/stylex.svg";

import SnipBear from "@/public/snippet-bear.jpg";
import SnipSnow from "@/public/snippet-snowshoe.jpg";
import SnipTree from "@/public/snippet-texas-tree.jpg";
import SnipHamock from "@/public/snippet-hamock.jpg";

import { colorTokens } from "./styles/colorTokens.stylex";
import { globalTokens } from "./styles/globalTokens.stylex";
import { animationStyles } from "./styles/animation";
import { shareStyles } from "./styles/sharedStyles";

const styles = stylex.create({
  introSection: {
    paddingTop: "2rem",
  },
  projectsGrid: {
    alignItems: "center",
    display: "grid",
    gridGap: "3rem",
    gridTemplateColumns: "repeat(auto-fill, minmax(16rem, 1fr))",
  },
  techStack: {
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
  },
  logoBG: {
    alignItems: "center",
    backgroundColor: colorTokens.surfaceOpacity,
    borderRadius: globalTokens.borderRadius24,
    display: "flex",
    justifyContent: "center",
    padding: "0.125rem 0.25rem",
  },
  /** About Section */
  grid: {
    alignItems: "center",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(18rem, 1fr))",
    gridGap: "2rem",
    justifyItems: "center",
  },
  imgContainer: {
    paddingTop: "2rem",
    paddingLeft: "2rem",
    position: "relative",
  },
  img: {
    borderRadius: globalTokens.borderRadius8,
  },
  imgBorder: {
    borderWidth: "0.125rem",
    borderStyle: "solid",
    borderColor: colorTokens.surfaceIndicator,
    borderRadius: globalTokens.borderRadius16,
    height: "90%",
    position: "absolute",
    width: "90%",
    left: 0,
    top: 0,
    zIndex: -1,
  },
  snippetGrid: {
    alignItems: "center",
    display: "grid",
    gridGap: "0",
    gridTemplateColumns: "repeat(auto-fill, minmax(10rem, 1fr))",
    marginBottom: "3rem",
  },
  card: {
    alignItems: "center",
    backgroundColor: colorTokens.surfacePrimary,
    borderColor: colorTokens.surfaceIndicator,
    borderWidth: "0.125rem",
    borderStyle: "solid",
    borderRadius: globalTokens.borderRadius16,
    display: "flex",
    justifyContent: "center",
    padding: "0.5rem",
    position: "relative",
    textAlign: "center",
  },
  cardTwist: {
    transform: "rotate(-4deg) translateZ(0px)",
  },
  cardTwist2: {
    transform: "rotate(10deg) translateZ(0px)",
  },
  cardTwist3: {
    transform: "rotate(-10deg) translateZ(0px)",
  },
  cardTwist4: {
    transform: "rotate(5deg) translateZ(0px)",
  },
});

export default function Home() {
  return (
    <div className="base-96 container padding-default">
      <section {...stylex.props(styles.introSection)}>
        <Typography styleOf="headlineFour">Megan Klingaman</Typography>
        <Typography as="h1" styleOf="headlineOne">
          Frontend Software Engineer,{" "}
          <Typography as="span" styleOf="headlineThree">
            with a passion for CSS and accessibility.
          </Typography>
        </Typography>
      </section>

      <section id="work" className="base-20">
        <Typography as="h2" styleOf="headlineTwo">
          Case studies
        </Typography>

        <article {...stylex.props(styles.projectsGrid)}>
          <div>
            <Image
              src={Larch}
              alt="Larch Woodworks"
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "0.75rem",
              }}
            />
          </div>

          <div className="base-8">
            <InlineLink
              styleOf="headlineFour"
              href="https://larchwoodworks.com/"
              target="_blank"
              noUnderline
            >
              Larch Woodworks
            </InlineLink>

            <Typography>
              A new website and logo were designed for Larch Woodworks. The
              initial phase involved the development of a marketing site, and
              the second phase is currently underway to construct an
              administrative site.
            </Typography>
            <Typography>
              Key features of the administrative site will include collecting
              quote requests, customer information, managing pricing models and
              materials.
            </Typography>
          </div>
        </article>

        <div {...stylex.props(styles.techStack)}>
          <Typography styleOf="bodyLarge">Tech Stack:</Typography>
          <div {...stylex.props(styles.logoBG)}>
            <Image src={NextLogo} style={{ width: "50%" }} alt="Nextjs Logo" />
          </div>
          <div {...stylex.props(styles.logoBG)}>
            <Image
              src={ConvexLogo}
              style={{ width: "50%" }}
              alt="Convex Logo"
            />
          </div>
          <div {...stylex.props(styles.logoBG)}>
            <Image
              src={StyleXLogo}
              style={{ width: "70%" }}
              alt="StyleX Logo"
            />
          </div>
        </div>
      </section>

      <hr {...stylex.props(shareStyles.divider)} />

      <section
        id="about"
        {...mergeStyleXProps(
          stylex.props(styles.grid, animationStyles.fadeIn),
          "base-20"
        )}
      >
        <div className="base-16">
          <Typography as="h2" styleOf="headlineTwo">
            About Me
          </Typography>
          <Typography>
            I&apos;ve spent the past 10 years across different areas of design
            and development. I started at a newspaper with design and
            advertising, then grew my development skills in digital marketing
            and website design. Currently, I work as a software engineer with a
            focus in UI and accessibilty.
          </Typography>
          <Typography>
            Outside of work you&apos;ll find me working with my horses and
            throwing a ball for my border collie. I love being outdoors, whether
            that&apos;s hiking, riding or soaking up the sun.
          </Typography>
        </div>
        <div {...stylex.props(styles.imgContainer)}>
          <span {...stylex.props(styles.imgBorder)} />
          <Image
            src="/Megan.jpg"
            alt="Megan Klingaman"
            width={320}
            height={389}
            priority
            {...stylex.props(styles.img)}
          />
        </div>
      </section>

      <section className="base-20">
        <Typography as="h3" styleOf="headlineTwo">
          Snippets
        </Typography>

        <Typography>About me highlight reel.</Typography>
        <div {...stylex.props(styles.snippetGrid)}>
          <div {...stylex.props(styles.card, styles.cardTwist)}>
            <Image
              src={SnipBear}
              alt="Larch Woodworks Logo"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>

          <div {...stylex.props(styles.card, styles.cardTwist2)}>
            <Image
              src={SnipSnow}
              alt="Larch Woodworks Logo"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>

          <div {...stylex.props(styles.card, styles.cardTwist3)}>
            <Image
              src={SnipTree}
              alt="Larch Woodworks Logo"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>

          <div {...stylex.props(styles.card, styles.cardTwist4)}>
            <Image
              src={SnipHamock}
              alt="Larch Woodworks Logo"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
