import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Handshake,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import Link from "next/link";
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative bg-cream">
      <Container className="pt-8 sm:pt-12 lg:pt-16">
        <div className="grid overflow-hidden rounded-[24px] bg-forest text-white lg:grid-cols-[1.02fr_1fr]">
          <div className="relative flex flex-col justify-center overflow-hidden px-6 py-12 sm:px-12 sm:py-16 lg:min-h-[510px] lg:py-16">
            <div
              className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full border-[54px] border-white/5"
              aria-hidden="true"
            />
            <p className="relative mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-lime">
              <span className="h-2 w-2 rounded-full bg-lime" />
              Learn. Innovate. Lead.
            </p>
            <h1
              id="hero-heading"
              className="relative text-[clamp(2.65rem,5.1vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.055em]"
            >
              A skilled Nigeria.
              <br />
              <span className="text-lime">A stronger future.</span>
            </h1>
            <p className="relative mt-6 max-w-md text-base leading-7 text-white/80 sm:text-lg">
              Empowering one million Nigerians through practical skills,
              innovation and entrepreneurship. Your next opportunity starts
              here.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/register" variant="light">
                Register interest <ArrowUpRight size={17} />
              </ButtonLink>
              <ButtonLink
                href="/programmes"
                variant="outline"
                className="hover:bg-white/10"
              >
                Explore programmes <ArrowRight size={17} />
              </ButtonLink>
            </div>
          </div>
          <div className="relative min-h-[270px] sm:min-h-[340px] lg:min-h-full">
            <Image
              src="/images/hero.webp"
              alt="Illustrative scene of Nigerian adults learning digital skills"
              fill
              preload
              sizes="(max-width:1023px) 100vw, 55vw"
              className="object-cover object-[65%_50%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent p-5 text-xs text-white">
              <span>Illustrative training scene</span>
            </div>
          </div>
        </div>
        <div className="grid gap-3 py-5 sm:grid-cols-2 sm:py-6">
          <Link
            href="/register"
            className="group flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-brand"
          >
            <div className="rounded-xl bg-cream p-3 text-brand">
              <GraduationCap size={26} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-forest">I&apos;m looking to learn</p>
              <p className="mt-1 text-sm text-stone-600">
                Find a pathway for your future.
              </p>
            </div>
            <ArrowUpRight
              size={22}
              className="text-brand transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/partnerships"
            className="group flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-brand"
          >
            <div className="rounded-xl bg-orange-50 p-3 text-orange-800">
              <Handshake size={26} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-forest">I want to make an impact</p>
              <p className="mt-1 text-sm text-stone-600">
                Discover partnership opportunities.
              </p>
            </div>
            <ArrowUpRight
              size={22}
              className="text-brand transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
