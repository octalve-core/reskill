import { Hero } from "./components/hero";
import { Overview } from "./components/overview";
import { Reskill } from "./components/reskill";
import { Course } from "./components/course";
import { Impact } from "./components/impact";
import { ProjectPhase } from "./components/projectphase";
import { Partner } from "./components/partner";
import { Cta } from "./components/cta";
import { PartnerLogos } from "@/features/partners/components/partner-logos";
export function Home() {
  return (
    <>
      <Hero />
      <Overview />
      <Reskill />
      <Course />
      <Impact />
      <ProjectPhase />
      <Partner />
      <PartnerLogos />
      <Cta />
    </>
  );
}
