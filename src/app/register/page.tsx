import type { Metadata } from "next";
import { CheckCircle2, Info } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";
import { pageHeroImages } from "@/lib/page-hero-images";
import { Container } from "@/components/ui/container";
import { SubmissionForm } from "@/features/forms/components/submission-form";
import { submissionsEnabled } from "@/lib/db";
import { getProgramme } from "@/lib/programmes";
export const metadata: Metadata = {
  title: "Register your interest",
  description:
    "Express interest in Re-Skill Nigeria's planned skills training programmes.",
};
export default async function Register({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string | string[] }>;
}) {
  const query = (await searchParams).programme;
  const selection =
    typeof query === "string" ? getProgramme(query)?.slug : undefined;
  return (
    <>
      <PageIntro
        image={pageHeroImages.register}
        title="Take the first step."
        description="Tell us about yourself and the skills you want to develop. We will use your interest to support programme planning and follow-up."
        label="Register interest"
      />
      <Container className="grid gap-8 py-12 lg:grid-cols-[1.45fr_.75fr] lg:gap-12">
        <SubmissionForm
          kind="registration"
          enabled={submissionsEnabled()}
          initialProgramme={selection}
        />
        <aside className="space-y-5">
          <div className="rounded-2xl bg-cream p-6">
            <h2 className="text-xl font-bold text-forest">
              What happens next?
            </h2>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-stone-700">
              {[
                "Select your preferred pathway.",
                "Submit your contact details securely.",
                "The team can contact you when programme details are confirmed.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-brand"
                  />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex gap-3 rounded-xl border border-stone-200 p-5 text-sm leading-6 text-stone-600">
            <Info size={20} className="shrink-0 text-brand" />
            <p>
              An expression of interest is not an admission offer. Training
              dates, delivery and eligibility will be communicated separately.
            </p>
          </div>
        </aside>
      </Container>
    </>
  );
}
