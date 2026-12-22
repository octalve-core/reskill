import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Handshake,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import Link from "next/link";
import { HeroArtwork } from "./hero-artwork";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <div
        data-home-hero-banner
        className="relative isolate overflow-hidden bg-brand text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-forest/20 via-transparent to-white/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full bg-[radial-gradient(circle,rgba(255,255,255,0.13)_1.2px,transparent_1.3px)] bg-[length:20px_20px] mask-[linear-gradient(to_right,transparent_15%,black_100%)] lg:w-2/3"
        />
        <Container className="grid items-center gap-4 pb-9 pt-12 sm:gap-8 sm:pb-12 sm:pt-16 lg:min-h-[610px] lg:grid-cols-[1fr_1.02fr] lg:gap-8 lg:py-12">
          <div className="relative z-10 max-w-[620px]">
            <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-lime">
              <span className="size-2 rounded-full bg-lime" />
              Learn. Innovate. Lead.
            </p>
            <h1
              id="hero-heading"
              className="text-[clamp(2.5rem,5vw,4.15rem)] font-bold leading-[1.035] tracking-[-0.045em]"
            >
              A skilled Nigeria.
              <span className="block text-lime">A stronger future.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white sm:mt-6 sm:text-lg sm:leading-8">
              Empowering one million Nigerians through practical skills,
              innovation and entrepreneurship. Your next opportunity starts
              here.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
              <ButtonLink
                href="/register"
                variant="white"
                className="focus-visible:outline-white"
              >
                Register interest <ArrowUpRight size={17} />
              </ButtonLink>
              <ButtonLink
                href="/programmes"
                variant="outline"
                className="hover:bg-white/10 focus-visible:outline-white"
              >
                Explore programmes <ArrowRight size={17} />
              </ButtonLink>
            </div>
          </div>
          <div className="w-full min-w-0 lg:justify-self-end">
            <HeroArtwork />
          </div>
        </Container>
      </div>

      <div className="bg-cream">
        <Container className="grid gap-3 py-5 sm:grid-cols-2 sm:py-6">
          <Link
            href="/register"
            className="group flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-brand"
          >
            <div className="rounded-xl bg-cream p-3 text-brand">
              <GraduationCap size={26} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-forest">I&apos;m looking to learn</p>
              <p className="mt-1 text-sm text-stone-600">
                Find a pathway for your future.
              </p>
            </div>
            <ArrowUpRight
              size={22}
              className="shrink-0 text-brand transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/partnerships"
            className="group flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-brand"
          >
            <div className="rounded-xl bg-orange-50 p-3 text-orange-800">
              <Handshake size={26} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-forest">I want to make an impact</p>
              <p className="mt-1 text-sm text-stone-600">
                Discover partnership opportunities.
              </p>
            </div>
            <ArrowUpRight
              size={22}
              className="shrink-0 text-brand transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </Container>
      </div>
    </section>
  );
}
