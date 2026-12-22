import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProgrammeCard } from "@/features/programmes/components/programme-card";
import { programmes } from "@/lib/programmes";
export function Course() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            label="Training opportunities"
            title="Find your next skill."
            description="Explore the planned digital training pathways and register interest in the area that matches your ambition."
          />
          <ButtonLink
            href="/programmes"
            variant="outline"
            className="text-brand"
          >
            All programmes <ArrowRight size={17} />
          </ButtonLink>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programmes.map((p) => (
            <ProgrammeCard key={p.slug} programme={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
