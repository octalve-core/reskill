import { Container } from "@/components/ui/container";
import { readPartnerLogos } from "@/lib/partner-logos";
import { PartnerLogoCarousel } from "./partner-logo-carousel";

export async function PartnerLogos() {
  const logos = await readPartnerLogos();
  if (logos.length === 0) return null;

  return (
    <section
      aria-label="Our partners"
      className="border-y border-stone-100 bg-white py-12 sm:py-16"
    >
      <Container>
        <PartnerLogoCarousel logos={logos} />
      </Container>
    </section>
  );
}
