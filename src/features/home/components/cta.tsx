import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
export function Cta() {
  return (
    <section className="bg-lime py-10 sm:py-12">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-forest sm:text-3xl">
            Your future starts with a skill.
          </h2>
          <p className="mt-2 text-sm text-forest/80 sm:text-base">
            Take the first step and tell us what you want to learn.
          </p>
        </div>
        <ButtonLink href="/register" variant="dark" className="shrink-0">
          Register interest <ArrowUpRight size={17} />
        </ButtonLink>
      </Container>
    </section>
  );
}
