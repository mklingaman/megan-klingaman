"use client";

import { useEffect } from "react";

import { colorTokens } from "@/app/design-system/colorTokens.stylex";

export function ScrollInteractions() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    let observer: IntersectionObserver | undefined;
    if (reduceMotion) {
      revealEls.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      );
      revealEls.forEach((el) => observer?.observe(el));
    }

    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("[data-spy]")
    );
    const sections = links
      .map((link) => document.getElementById(link.dataset.spy ?? ""))
      .filter((el): el is HTMLElement => Boolean(el));

    let onScroll: (() => void) | undefined;
    if (sections.length) {
      const setActive = (id: string) => {
        links.forEach((link) => {
          const isActive = link.dataset.spy === id;
          const bar = link.querySelector<HTMLElement>("[data-spy-bar]");
          link.style.color = isActive
            ? colorTokens.contentPrimary
            : colorTokens.contentTertiary;
          if (bar) {
            bar.style.width = isActive ? "3rem" : "1.625rem";
            bar.style.backgroundColor = isActive
              ? colorTokens.contentActionPrimaryHover
              : colorTokens.surfaceIndicator;
          }
          if (isActive) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      };

      onScroll = () => {
        let current = sections[0].id;
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= 160) current = section.id;
        }
        setActive(current);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    return () => {
      observer?.disconnect();
      if (onScroll) window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
