import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getProgramme, programmes } from "@/lib/programmes";
import { PageIntro } from "@/components/ui/page-intro";
import { programmeHeroImages } from "@/lib/page-hero-images";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProgramme((await params).slug);
  return p
    ? { title: p.title, description: p.description }
    : { title: "Programme not found" };
}
export default async function ProgrammeDetail({ params }: Props) {
  const p = getProgramme((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageIntro
        image={programmeHeroImages[p.slug]}
        label="Programme"
        title={p.title}
        description={p.description}
      />
      <Container className="grid gap-10 py-14 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand">
            {p.category}
          </p>
          <h2 className="mt-3 text-3xl font-bold text-forest">
            What you could explore
          </h2>
          <p className="mt-3 text-stone-600">
            The following focus areas are indicative, pending confirmation of
            the curriculum.
          </p>
          <ul className="mt-6 space-y-4">
            {p.topics.map((t) => (
              <li key={t} className="flex items-center gap-3 text-stone-700">
                <CheckCircle2 size={20} className="text-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <aside className="rounded-2xl bg-cream p-7">
          <h2 className="text-2xl font-bold text-forest">
            Interested in {p.title}?
          </h2>
          <p className="mt-3 leading-7 text-stone-600">
            Tell us about your interest. Programme dates, venues, fees (if any),
            and requirements have not yet been confirmed.
          </p>
          <div className="mt-6">
            <ButtonLink
              href={`/register?programme=${p.slug}`}
              className="w-full"
            >
              Register interest <ArrowUpRight size={17} />
            </ButtonLink>
          </div>
        </aside>
      </Container>
    </>
  );
}
