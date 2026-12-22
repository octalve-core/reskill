import {
  ArrowRight,
  ClipboardList,
  GraduationCap,
  MapPinned,
  Network,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { phases } from "@/lib/programmes";

const phaseIcons = {
  "Phase one": ClipboardList,
  "Phase two": GraduationCap,
  "Phase three": MapPinned,
  "Phase four": Network,
} satisfies Record<(typeof phases)[number]["label"], LucideIcon>;

export function ProjectPhase({
  showRoadmapLink = true,
}: {
  showRoadmapLink?: boolean;
}) {
  return (
    <section aria-label="Implementation roadmap" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionHeading
            label="Implementation roadmap"
            title="A national vision. A phased approach."
            description="From programme design and the pilot to nationwide delivery, each phase builds on the last."
          />
          {showRoadmapLink && (
            <ButtonLink
              href="/projects"
              variant="outline"
              className="text-brand"
            >
              Explore our roadmap <ArrowRight size={17} />
            </ButtonLink>
          )}
        </div>

        <ol className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {phases.map((phase) => {
            const Icon = phaseIcons[phase.label];
            return (
              <li
                key={phase.name}
                className="relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white p-6 pt-7 sm:p-7 sm:pt-8 xl:p-6 xl:pt-7"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-brand"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon size={25} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.11em] text-brand">
                    {phase.label}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold leading-snug tracking-[-0.025em] text-forest">
                  {phase.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-600 sm:text-base sm:leading-7">
                  {phase.description}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
