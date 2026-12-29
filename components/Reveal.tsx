"use client";

import { useEffect } from "react";

// Text blocks marked data-reveal rise into place the first time they scroll into view.
// They are only hidden once this runs (data-reveal="wait"), so without the script, or
// with reduced motion, everything simply shows. Blocks already on screen or above it
// (a reload part-way down the page) are left alone.
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        // Everything now in view or already scrolled past shows, so a fast jump never
        // leaves a block hidden above the screen. Blocks that arrive together follow
        // one another, in page order; those above the screen take no turn, or a jump
        // down the page (a menu link) would wait on every block it passed.
        const due = blocks
          .filter((el) => el.dataset.reveal === "wait")
          .map((el) => ({ el, box: el.getBoundingClientRect() }))
          .filter(({ box }) => box.top < window.innerHeight * 0.9);
        let turn = 0;
        for (const { el, box } of due) {
          el.style.transitionDelay = box.bottom > 0 ? `${turn++ * 90}ms` : "0ms";
          el.dataset.reveal = "in";
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const el of blocks) {
      el.dataset.reveal = "wait";
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return null;
}
