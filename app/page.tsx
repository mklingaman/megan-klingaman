import * as stylex from "@stylexjs/stylex";

import {
  Experience,
  Larch,
  SelectedWork,
  Sidebar,
} from "@/app/components";
import { mergeStyleXProps } from "@/app/utilities/mergeStylexProps";
import { breakpoints } from "./design-system/globalTokens.stylex";

const styles = stylex.create({
  layout: {
    display: "flex",
    flexWrap: "wrap",
    gap: "4rem",
    alignItems: "flex-start",
  },
  aside: {
    backgroundImage:
    "radial-gradient(ellipse at center, rgba(145,132,217,0.15), rgba(145,132,217,0) 68%)",
    flex: "1 1 20rem",
    position: {
      default: "inherit",
      [breakpoints.large]: "sticky",
    },
    top: 0,
  },
  content: {
    flex: "1 1 32.5rem",
  },
});

export default function Home() {
  return (
    <>
      <main
        {...mergeStyleXProps(
          stylex.props(styles.layout),
          "container padding-default",
        )}
      >
        <aside
          {...mergeStyleXProps(stylex.props(styles.aside), "padding-default")}
        >
          <Sidebar />
        </aside>
        <div {...mergeStyleXProps(stylex.props(styles.content), "base-48")}>
          <Experience />
          <SelectedWork />
          <Larch />
        </div>
      </main>
    </>
  );
}
