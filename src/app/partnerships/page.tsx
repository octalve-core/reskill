import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { pageHeroImages } from "@/lib/page-hero-images";
import { Container } from "@/components/ui/container";
import { SubmissionForm } from "@/features/forms/components/submission-form";
import { submissionsEnabled } from "@/lib/db";
import { partnershipAreas } from "@/lib/programmes";
import { site } from "@/lib/site";
import { PartnerLogos } from "@/features/partners/components/partner-logos";
import { Handshake, Check } from "lucide-react";
export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Partner with Re-Skill Nigeria to support skills development, innovation and economic inclusion.",
};
export default function Partnerships() {
  return (
    <>
      <PageIntro
        image={pageHeroImages.partnerships}
        title="Real change takes partnership."
        description="Join institutions, businesses and development organisations in building pathways for inclusive workforce development."
        label="Partnerships"
      />
      <PartnerLogos />
      <Container className="grid items-start gap-8 py-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
        <div>
          <div className="mb-6 rounded-2xl bg-cream p-6">
            <Handshake className="text-brand" size={32} />
            <h2 className="mt-4 text-xl font-bold text-forest">
              Initiative leadership
            </h2>
            <p className="mt-3 text-sm font-semibold">Established by</p>
            <p className="mt-1 text-stone-600">{site.founder}</p>
            <p className="mt-4 text-sm font-semibold">Strategic partner</p>
            <p className="mt-1 text-stone-600">{site.strategicPartner}</p>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-forest">
            Ways to collaborate
          </h2>
          <ul className="mt-5 space-y-3">
            {partnershipAreas
              .filter((a) => a !== "Other")
              .map((a) => (
                <li
                  key={a}
                  className="flex gap-3 text-sm leading-6 text-stone-700"
                >
                  <Check size={18} className="mt-1 shrink-0 text-brand" />
                  {a}
                </li>
              ))}
          </ul>
        </div>
        <div id="enquiry" className="scroll-mt-32">
          <SubmissionForm kind="partnership" enabled={submissionsEnabled()} />
        </div>
      </Container>
    </>
  );
}
