import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "./container";
import type { PageHeroImage } from "@/lib/page-hero-images";

export function PageIntro({
  title,
  description,
  label,
  image,
}: {
  title: string;
  description: string;
  label: string;
  image: PageHeroImage;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand text-white">
      <Image
        src={image}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        preload
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-brand/90 lg:bg-transparent lg:bg-linear-to-r lg:from-brand/95 lg:via-brand/90 lg:via-70% lg:to-brand/58"
      />
      <Container className="relative py-13 sm:py-18 lg:py-22">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-sm text-white"
        >
          <Link
            href="/"
            className="hover:underline focus-visible:outline-2 focus-visible:outline-white"
          >
            Home
          </Link>
          <ChevronRight size={15} aria-hidden="true" />
          <span className="font-semibold text-white" aria-current="page">
            {label}
          </span>
        </nav>
        <h1 className="max-w-3xl text-4xl font-bold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-white sm:text-xl sm:leading-8">
          {description}
        </p>
      </Container>
    </section>
  );
}
