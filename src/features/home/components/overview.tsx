import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
export function Overview() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream">
            <Image
              src="/images/overview.webp"
              alt="Illustrative group collaborating on a laptop"
              fill
              sizes="(max-width:1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 right-4 rounded-xl bg-lime px-5 py-4 text-forest sm:right-6">
            <p className="text-3xl font-bold tracking-tight sm:text-4xl">
              1 million
            </p>
            <p className="text-sm font-medium">lives to empower</p>
          </div>
        </Reveal>
        <div className="pt-3">
          <SectionHeading
            label="Who we are"
            title="Bridging the gap between potential and opportunity."
            description="Re-Skill Nigeria is a national workforce transformation initiative established by Josephine and the Nobles Memorial Foundation in strategic partnership with JAC Group of Companies."
          />
          <p className="mt-4 leading-7 text-stone-600">
            We aim to equip Nigerians with practical, industry-relevant skills
            and connect them to pathways for employment, enterprise and
            sustainable livelihoods.
          </p>
          <div className="mt-6">
            <ButtonLink href="/about" variant="outline" className="text-brand">
              Get to know us <ArrowUpRight size={17} />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
