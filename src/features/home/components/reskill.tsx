import { Lightbulb, Target, UsersRound, BriefcaseBusiness } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
const pillars = [
  {
    icon: Lightbulb,
    title: "Learn",
    description:
      "Accessible, practical skills that prepare people for the evolving economy.",
  },
  {
    icon: Target,
    title: "Innovate",
    description:
      "Entrepreneurship, digital innovation and creative problem-solving.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Lead",
    description:
      "Career readiness, mentorship and pathways to meaningful work.",
  },
  {
    icon: UsersRound,
    title: "Include",
    description:
      "Opportunities for youth, women, people with disabilities and underserved communities.",
  },
];
export function Reskill() {
  return (
    <section className="bg-cream py-16 sm:py-22">
      <Container>
        <SectionHeading
          label="Our approach"
          title="Skills that change what is possible."
          description="More than training: a foundation for long-term participation in Nigeria's economy."
        />
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <article
              key={p.title}
              className={`rounded-2xl p-6 sm:p-7 ${i === 0 ? "bg-brand text-white" : i === 1 ? "bg-lime text-forest" : i === 2 ? "bg-forest text-white" : "bg-white text-forest border border-stone-200"}`}
            >
              <p.icon size={31} strokeWidth={1.7} />
              <h3 className="mt-8 text-2xl font-bold tracking-tight">
                {p.title}
              </h3>
              <p
                className={`mt-3 text-sm leading-6 ${i === 0 || i === 2 ? "text-white/80" : "text-forest/80"}`}
              >
                {p.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
