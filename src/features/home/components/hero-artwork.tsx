"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HeroVisual } from "./hero-visual";

const SLIDE_INTERVAL_MS = 7_000;
const TRANSITION_SECONDS = 0.75;

type Slide = 0 | 1;

export function HeroArtwork() {
  const artwork = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Slide>(0);
  const [imageReady, setImageReady] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = artwork.current;
    const banner = node?.closest<HTMLElement>("[data-home-hero-banner]");
    if (!node || !banner) return;

    // The whole banner (including its copy and CTAs) pauses the next change.
    // Touch does not leave the cycle stuck in a synthetic hover state.
    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType !== "touch") setHovered(true);
    };
    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType !== "touch") setHovered(false);
    };
    const onFocusIn = () => setFocused(true);
    const onFocusOut = (event: FocusEvent) => {
      if (
        !(event.relatedTarget instanceof Node) ||
        !banner.contains(event.relatedTarget)
      ) {
        setFocused(false);
      }
    };
    const onVisibility = () =>
      setTabVisible(document.visibilityState === "visible");
    banner.addEventListener("pointerenter", onPointerEnter);
    banner.addEventListener("pointermove", onPointerEnter);
    banner.addEventListener("pointerleave", onPointerLeave);
    banner.addEventListener("focusin", onFocusIn);
    banner.addEventListener("focusout", onFocusOut);
    document.addEventListener("visibilitychange", onVisibility);

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) =>
            setInView(entry?.isIntersecting ?? false),
          );
    observer?.observe(node);

    return () => {
      banner.removeEventListener("pointerenter", onPointerEnter);
      banner.removeEventListener("pointermove", onPointerEnter);
      banner.removeEventListener("pointerleave", onPointerLeave);
      banner.removeEventListener("focusin", onFocusIn);
      banner.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
    };
  }, []);

  const paused = hovered || focused || !inView || !tabVisible;

  // Wait for the new asset to load before permitting the first switch. A
  // failed image request leaves the existing orbit visible indefinitely.
  useEffect(() => {
    if (!imageReady || paused || reducedMotion) return;
    const timer = window.setTimeout(
      () => setActive((slide) => (slide === 0 ? 1 : 0)),
      SLIDE_INTERVAL_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, imageReady, paused, reducedMotion]);

  const selected: Slide = reducedMotion || !imageReady ? 0 : active;
  const transition = {
    duration: reducedMotion ? 0 : TRANSITION_SECONDS,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <div
      ref={artwork}
      role="img"
      aria-label="Re-Skill Nigeria connects youth empowerment, digital learning, workforce training and entrepreneurship, with a programme target of one million Nigerians."
      data-hero-artwork
      data-active-slide={selected}
      className="relative isolate mx-auto aspect-square w-full max-w-[570px]"
    >
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: selected === 0 ? 1 : 0,
          scale: selected === 0 ? 1 : 0.93,
        }}
        transition={transition}
        className="pointer-events-none absolute inset-0"
      >
        <HeroVisual />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: selected === 1 ? 1 : 0,
          scale: selected === 1 ? 1 : 0.93,
        }}
        transition={transition}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/hero-impact.webp"
          alt=""
          fill
          sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 570px, (max-width: 1279px) 46vw, 570px"
          loading="eager"
          fetchPriority="low"
          onLoad={() => setImageReady(true)}
          onError={() => setImageReady(false)}
          className="object-contain"
        />
      </motion.div>
    </div>
  );
}
