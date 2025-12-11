import * as stylex from "@stylexjs/stylex";
import Image from "next/image";

import { TextLink, InlineLink, Typography } from "@/app/components";
import { mergeStyleXProps } from "@/app/utilities";
import Larch from "@/public/LarchWoodworks.jpg";

import { colorTokens } from "./styles/colorTokens.stylex";
import { globalTokens } from "./styles/globalTokens.stylex";

const styles = stylex.create({
  main: {
    paddingTop: "4rem",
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
    borderWidth: "0.25rem",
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
});

export default function Home() {
  return (
    <main
      {...mergeStyleXProps(
        stylex.props(styles.main),
        "base-52 container default-padding"
      )}
    >
      <div {...stylex.props(styles.grid)}>
        <div>
          <Typography>Hi, my name is</Typography>
          <Typography as="h1" styleOf="headlineLarge">
            Megan Klingaman
          </Typography>
          <Typography>
            I&apos;m a software engineer with passion for CSS and accessibilty.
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
      </div>

      <section className="base-20">
        <Typography as="h2" styleOf="headlineMedium">
          About Me
        </Typography>
        <Typography>
          I&apos;ve spent the past 10 years across different areas of design and
          development. I started at a newspaper with design and advertising,
          then grew my development skills in digital marketing and website
          design. Currently, I work as a software engineer with a focus in UI
          and accessibilty.
        </Typography>
        <Typography>
          Outside of work you&apos;ll find me working with my horses and
          throwing a ball for my border collie. I love being outdoors, whether
          that&apos;s hiking, riding or soaking up the sun.
        </Typography>
      </section>

      <hr {...stylex.props(styles.divider)} />

      <section className="base-20">
        <Typography as="h2" styleOf="headlineMedium">
          Projects
        </Typography>

        <div {...stylex.props(styles.projectsGrid)}>
          <div className="base-16">
            <article className="base-8">
              <TextLink href="https://larchwoodworks.com/" target="_blank">
                Larch Woodworks
              </TextLink>
              <Typography styleOf="bodyMedium">
                Marketing site and future admin side.{" "}
                <InlineLink
                  target="_blank"
                  href="https://gitlab.com/mklink/larch-woodworks"
                >
                  View code
                </InlineLink>
              </Typography>
            </article>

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
        </div>
      </section>
    </main>
  );
}
