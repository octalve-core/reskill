"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { PartnerLogo } from "@/lib/partner-logos";
import { cn } from "@/lib/utils";

// At least one full viewport of unique logos is required for the
// duplicated sequence to loop seamlessly, including exactly five on desktop.
const movement = {
  desktop: {
    track:
      "motion-safe:flex-nowrap motion-safe:justify-start motion-safe:animate-[partner-marquee_var(--partner-duration)_linear_infinite]",
    duplicate: "motion-safe:block",
    control: "motion-safe:inline-flex",
  },
  tablet: {
    track:
      "motion-safe:max-lg:flex-nowrap motion-safe:max-lg:justify-start motion-safe:max-lg:animate-[partner-marquee_var(--partner-duration)_linear_infinite]",
    duplicate: "motion-safe:max-lg:block",
    control: "motion-safe:max-lg:inline-flex",
  },
  mobile: {
    track:
      "motion-safe:max-sm:flex-nowrap motion-safe:max-sm:justify-start motion-safe:max-sm:animate-[partner-marquee_var(--partner-duration)_linear_infinite]",
    duplicate: "motion-safe:max-sm:block",
    control: "motion-safe:max-sm:inline-flex",
  },
  static: { track: "", duplicate: "", control: "" },
} as const;

function getMovement(count: number) {
  if (count >= 5) return movement.desktop;
  if (count >= 3) return movement.tablet;
  if (count >= 2) return movement.mobile;
  return movement.static;
}

function LogoTile({
  logo,
  decorative = false,
  className,
}: {
  logo: PartnerLogo;
  decorative?: boolean;
  className?: string;
}) {
  return (
    <li
      aria-hidden={decorative || undefined}
      className={cn(
        "w-[var(--partner-slot)] shrink-0 px-1.5 py-1.5 sm:px-2",
        className,
      )}
    >
      <div className="h-24 rounded-xl border border-stone-200 bg-white p-4 sm:h-28 sm:p-5 lg:h-32">
        <div className="relative size-full">
          <Image
            src={logo.src}
            alt={decorative ? "" : logo.name}
            fill
            sizes="(max-width: 639px) 45vw, (max-width: 1023px) 30vw, 210px"
            unoptimized={logo.isSvg}
            className="object-contain"
          />
        </div>
      </div>
    </li>
  );
}

export function PartnerLogoCarousel({
  logos,
}: {
  logos: readonly PartnerLogo[];
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const mode = getMovement(logos.length);

  useEffect(() => {
    if (!viewport.current || typeof IntersectionObserver === "undefined")
      return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting ?? false),
      { rootMargin: "80px" },
    );
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
        <h2 className="text-2xl font-bold tracking-[-0.035em] text-forest sm:text-3xl lg:text-4xl">
          Our partners
        </h2>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className={cn(
            "hidden min-h-11 items-center gap-2 rounded-full border border-stone-200 px-4 text-sm font-semibold text-brand transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand",
            mode.control,
          )}
        >
          {paused ? (
            <Play size={16} aria-hidden="true" />
          ) : (
            <Pause size={16} aria-hidden="true" />
          )}
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </button>
      </div>
      <div ref={viewport} className="overflow-hidden">
        <ul
          aria-label="Partner organisations"
          style={
            {
              "--partner-count": logos.length,
              "--partner-duration": `${Math.max(12, logos.length * 3.5)}s`,
              animationPlayState: paused || !inView ? "paused" : undefined,
            } as CSSProperties
          }
          className={cn(
            "flex w-full flex-wrap justify-center [--partner-slot:50%] sm:[--partner-slot:33.333333%] lg:[--partner-slot:20%] hover:[animation-play-state:paused]",
            mode.track,
          )}
        >
          {logos.map((logo) => (
            <LogoTile key={logo.src} logo={logo} />
          ))}
          {logos.length >= 2 &&
            logos.map((logo) => (
              <LogoTile
                key={`copy-${logo.src}`}
                logo={logo}
                decorative
                className={cn("hidden", mode.duplicate)}
              />
            ))}
        </ul>
      </div>
    </>
  );
}
