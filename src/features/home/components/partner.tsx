import {
  ArrowUpRight,
  Building2,
  Landmark,
  GraduationCap,
  Handshake,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
export function Partner() {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <Container className="grid gap-8 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand">
            Partnerships
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.04em] text-forest sm:text-4xl lg:text-[44px]">
            Let&apos;s build Nigeria&apos;s workforce together.
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-stone-600">
            We invite institutions, employers, sponsors and training
            organisations to help expand opportunities for Nigerians.
          </p>
          <div className="mt-6">
            <ButtonLink href="/partnerships">
              Become a partner <ArrowUpRight size={17} />
            </ButtonLink>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Landmark, label: "Government & institutions" },
            { icon: Building2, label: "Employers & sponsors" },
            { icon: GraduationCap, label: "Training providers" },
            { icon: Handshake, label: "Development partners" },
          ].map((p) => (
            <div
              key={p.label}
              className="flex min-h-32 flex-col justify-between rounded-xl border border-stone-200 bg-white p-5"
            >
              <p.icon size={28} className="text-brand" />
              <p className="mt-5 text-sm font-semibold text-forest sm:text-base">
                {p.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
