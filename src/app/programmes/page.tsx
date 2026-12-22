import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { pageHeroImages } from "@/lib/page-hero-images";
import { Container } from "@/components/ui/container";
import { Catalogue } from "@/features/programmes/components/catalogue";
export const metadata: Metadata = {
  title: "Training programmes",
  description:
    "Explore Re-Skill Nigeria's planned digital skills training pathways.",
};
export default function Programmes() {
  return (
    <>
      <PageIntro
        image={pageHeroImages.programmes}
        title="Skills for a changing world."
        description="Discover our planned training pathways, from digital foundations to emerging technologies and business skills."
        label="Programmes"
      />
      <Container className="py-12 sm:py-16">
        <Catalogue />
        <p className="mt-8 rounded-xl bg-cream p-5 text-sm leading-6 text-stone-600">
          Course schedules, eligibility, certification details and delivery
          arrangements will be communicated once confirmed. Registering interest
          does not guarantee admission.
        </p>
      </Container>
    </>
  );
}
