import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { pageHeroImages } from "@/lib/page-hero-images";
import { Container } from "@/components/ui/container";
import { Overview } from "@/features/home/components/overview";
import { Reskill } from "@/features/home/components/reskill";
import { Impact } from "@/features/home/components/impact";
import { Cta } from "@/features/home/components/cta";
export const metadata: Metadata = {
  title: "About us",
  description:
    "Learn about Re-Skill Nigeria's vision, mission and inclusive approach to workforce development.",
};
export default function About() {
  return (
    <>
      <PageIntro
        image={pageHeroImages.about}
        label="About us"
        title="Building a skilled, productive Nigeria."
        description="A national workforce transformation initiative bridging education, employability, entrepreneurship and economic productivity."
      />
      <Overview />
      <Container className="grid gap-4 pb-16 md:grid-cols-2">
        <article className="rounded-2xl bg-brand p-8 text-white">
          <h2 className="text-3xl font-bold">Our vision</h2>
          <p className="mt-4 leading-7 text-white/85">
            To build Africa&apos;s largest workforce development programme by
            equipping one million Nigerians with future-ready skills that
            promote employment, entrepreneurship, innovation and sustainable
            economic growth.
          </p>
        </article>
        <article className="rounded-2xl bg-lime p-8 text-forest">
          <h2 className="text-3xl font-bold">Our mission</h2>
          <p className="mt-4 leading-7">
            To create opportunities for Nigerians through accessible, practical
            and industry-driven training while fostering partnerships that
            strengthen national human capital development.
          </p>
        </article>
      </Container>
      <Reskill />
      <Container className="py-14">
        <h2 className="text-3xl font-bold text-forest">Who we aim to serve</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Youth",
            "Women",
            "Persons with disabilities",
            "Graduates",
            "Job seekers",
            "Entrepreneurs",
            "Rural communities",
            "Internally displaced persons",
            "Small business owners",
          ].map((t) => (
            <li
              key={t}
              className="rounded-lg border border-stone-200 px-5 py-4 font-semibold text-forest"
            >
              {t}
            </li>
          ))}
        </ul>
      </Container>
      <Impact />
      <Cta />
    </>
  );
}
