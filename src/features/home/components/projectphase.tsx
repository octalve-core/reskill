import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { phases } from "@/lib/programmes";
export function ProjectPhase() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            label="Implementation roadmap"
            title="A national vision. A phased approach."
            description="From programme design and the pilot to nationwide delivery, each phase builds on the last."
          />
          <ButtonLink href="/projects" variant="outline" className="text-brand">
            Explore our roadmap <ArrowRight size={17} />
          </ButtonLink>
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((p, i) => (
            <li key={p.name} className="border-t-[3px] border-brand pt-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-brand">
                  {p.label}
                </span>
                <span className="text-[36px] font-bold leading-none tracking-tight text-brand/25">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-forest">{p.name}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-600">
                {p.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
