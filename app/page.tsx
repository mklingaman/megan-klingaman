import * as stylex from "@stylexjs/stylex";
import Image from "next/image";

import { InlineLink, Typography } from "@/app/components";
import { mergeStyleXProps } from "@/app/utilities";
import Larch from "@/public/LarchWoodworks.jpg";

import SnipBear from "@/public/snippet-bear.jpg";
import SnipSnow from "@/public/snippet-snowshoe.jpg";
import SnipTree from "@/public/snippet-texas-tree.jpg";
import SnipHamock from "@/public/snippet-hamock.jpg";

import { colorTokens } from "./styles/colorTokens.stylex";
import { globalTokens } from "./styles/globalTokens.stylex";

const styles = stylex.create({
  main: {
    paddingTop: "4rem",
    paddingBottom: "4rem",
  },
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
  projectSection: {
    // backgroundColor: colorTokens.surfaceSecondary,
    paddingTop: "4rem",
    paddingBottom: "4rem",
  },
  divider: {
    borderColor: colorTokens.surfaceIndicator,
    width: "25%",
    marginLeft: "auto",
    marginRight: "auto",
  },
  projectsGrid: {
    alignItems: "center",
    display: "grid",
    gridGap: "2rem",
    gridTemplateColumns: "repeat(auto-fill, minmax(16rem, 1fr))",
  },
  card: {
    alignItems: "center",
    borderColor: colorTokens.surfaceIndicator,
    borderWidth: "0.125rem",
    borderStyle: "solid",
    borderRadius: globalTokens.borderRadius16,
    display: "flex",
    justifyContent: "center",
    padding: "0.5rem",
    textAlign: "center",
  },
  cardLight: {
    backgroundColor: colorTokens.surfaceSecondary,
  },
  cardDark: {
    backgroundColor: colorTokens.surfacePrimary,
  },
  snippetGrid: {
    alignItems: "center",
    display: "grid",
    gridGap: "0",
    gridTemplateColumns: "repeat(auto-fill, minmax(10rem, 1fr))",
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
    <main {...mergeStyleXProps(stylex.props(styles.main), "base-52")}>
      <section className="container padding-default">
        <Typography as="h1" styleOf="headlineOne">
          I'm Megan — a Frontend Software Engineer,{" "}
          <Typography as="span" styleOf="headlineThree">
            with passion for CSS and accessibility.
          </Typography>
        </Typography>
      </section>

      <section id="work" {...stylex.props(styles.projectSection)}>
        <div className="container padding-default base-20">
          <Typography as="h2" styleOf="headlineTwo">
            Case studies
          </Typography>

          <div>
            <div className="base-16">
              <article className="base-8">
                <Typography>
                  <InlineLink
                    href="https://larchwoodworks.com/"
                    target="_blank"
                  >
                    Larch Woodworks
                  </InlineLink>{" "}
                  Next.js and Convex marketing site and future admin side.
                </Typography>
              </article>

              <div>
                <Image
                  src={Larch}
                  alt="Larch Woodworks"
                  sizes="100vw"
                  style={{
                    width: "50%",
                    height: "auto",
                    borderRadius: "0.75rem",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr {...stylex.props(styles.divider)} />

      <section
        id="about"
        {...mergeStyleXProps(
          stylex.props(styles.grid),
          "base-20 container padding-default"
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

      <section className="container padding-default base-20">
        <Typography as="h3" styleOf="headlineTwo">
          Snippets
        </Typography>

        <Typography>About me highlight reel.</Typography>
        <div {...stylex.props(styles.snippetGrid)}>
          <div
            {...stylex.props(styles.card, styles.cardDark, styles.cardTwist)}
          >
            <Image
              src={SnipBear}
              alt="Larch Woodworks Logo"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>

          <div
            {...stylex.props(styles.card, styles.cardDark, styles.cardTwist2)}
          >
            <Image
              src={SnipSnow}
              alt="Larch Woodworks Logo"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>

          <div
            {...stylex.props(styles.card, styles.cardDark, styles.cardTwist3)}
          >
            <Image
              src={SnipTree}
              alt="Larch Woodworks Logo"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>

          <div
            {...stylex.props(styles.card, styles.cardDark, styles.cardTwist4)}
          >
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
    </main>
  );
}
