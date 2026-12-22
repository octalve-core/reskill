"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

// Each satellite is independent, so its content, size, placement and motion
// can be refined without re-exporting the whole illustration.
const satellites = [
  {
    image: "/images/orbit/youth.webp",
    alt: "Youth empowerment",
    position: "left-[26%] top-[17%]",
  },
  {
    image: "/images/orbit/digital-skills.webp",
    alt: "Digital skills and education",
    position: "left-[77.5%] top-[20%]",
  },
  {
    image: "/images/orbit/workforce.webp",
    alt: "Practical workforce training",
    position: "left-[13%] top-[67.5%]",
  },
  {
    image: "/images/orbit/entrepreneurship.webp",
    alt: "Employment and entrepreneurship",
    position: "left-[80.5%] top-[77%]",
  },
] as const;

export function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="Re-Skill Nigeria connects youth empowerment, digital learning, practical workforce training and entrepreneurship."
      className="relative isolate mx-auto aspect-square w-full max-w-[570px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-[9%] rounded-full border-[1.5px] border-dashed border-white/80 sm:border-2"
      />

      {/* Main identity stays prominent: its diameter is three times the satellites. */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={reduceMotion ? undefined : { scale: [0.975, 1] }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute left-1/2 top-1/2 flex size-[58%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white"
      >
        <Image
          src="/images/logo.webp"
          alt=""
          width={1526}
          height={1031}
          sizes="(max-width: 639px) 42vw, (max-width: 1023px) 250px, 260px"
          className="h-auto w-[76%] object-contain"
          loading="eager"
        />
      </motion.div>

      {satellites.map((satellite, index) => (
        <div
          key={satellite.image}
          aria-hidden="true"
          className={`absolute size-[19.8%] -translate-x-1/2 -translate-y-1/2 ${satellite.position}`}
        >
          <motion.div
            initial={false}
            animate={reduceMotion ? undefined : { y: [7, 0], scale: [0.95, 1] }}
            transition={{
              duration: 0.55,
              delay: index * 0.075,
              ease: "easeOut",
            }}
            className="relative size-full"
          >
            <Image
              src={satellite.image}
              alt=""
              fill
              sizes="(max-width: 639px) 19vw, 115px"
              className="object-contain"
              loading="eager"
            />
          </motion.div>
        </div>
      ))}
    </div>
  );
}
