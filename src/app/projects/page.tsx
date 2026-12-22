import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { pageHeroImages } from "@/lib/page-hero-images";
import { Container } from "@/components/ui/container";
import { ProjectPhase } from "@/features/home/components/projectphase";
import { Impact } from "@/features/home/components/impact";
import { Cta } from "@/features/home/components/cta";
export const metadata: Metadata = {
  title: "Projects and roadmap",
  description:
    "Discover the proposed phased implementation of Re-Skill Nigeria.",
};
export default function Projects() {
  return (
    <>
      <PageIntro
        image={pageHeroImages.projects}
        title="From vision to lasting impact."
        description="Our implementation plan lays the groundwork for a nationwide ecosystem of skills, opportunity and enterprise."
        label="Projects"
      />
      <ProjectPhase showRoadmapLink={false} />
      <Impact />
      <Container className="py-14 sm:py-20">
        <h2 className="text-3xl font-bold text-forest">
          Areas of national impact
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Workforce readiness",
            "Digital inclusion",
            "Entrepreneurship and MSME growth",
            "Women and vulnerable populations",
            "Innovation and technology adoption",
            "Sustainable livelihoods",
          ].map((t) => (
            <article key={t} className="rounded-xl border border-stone-200 p-6">
              <h3 className="font-semibold text-forest">{t}</h3>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-stone-600">
          Specific projects, cohort dates and locations will be published as
          implementation details are confirmed.
        </p>
      </Container>
      <Cta />
    </>
  );
}
