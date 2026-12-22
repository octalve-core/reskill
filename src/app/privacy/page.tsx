import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { pageHeroImages } from "@/lib/page-hero-images";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How Re-Skill Nigeria handles information collected through this website.",
};
export default function Privacy() {
  return (
    <>
      <PageIntro
        image={pageHeroImages.privacy}
        title="Privacy notice"
        label="Privacy"
        description="How information submitted through this website is used."
      />
      <Container className="max-w-3xl space-y-7 py-14 text-base leading-7 text-stone-700">
        <section>
          <h2 className="text-xl font-bold text-forest">
            Who handles your information?
          </h2>
          <p className="mt-2">
            Re-Skill Nigeria is an initiative of {site.founder}, working with{" "}
            {site.strategicPartner}. Contact the programme team at{" "}
            <a
              href={`mailto:${site.email}`}
              className="break-all text-brand underline"
            >
              {site.email}
            </a>{" "}
            with questions about information you provide.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-forest">
            What we collect and why
          </h2>
          <p className="mt-2">
            Registration collects your name, contact details, state, training
            interest and beneficiary category for programme planning and
            follow-up. Partnership enquiries collect contact details,
            organisation information and your proposed area of collaboration.
            Submission systems also process limited technical information to
            prevent abuse. Do not send identity documents, payment information
            or sensitive medical information through these forms.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-forest">Storage and access</h2>
          <p className="mt-2">
            Information is intended for authorised programme personnel and the
            service providers supporting the website and database. Submissions
            are not displayed publicly. Records should be retained only as long
            as needed for programme administration and applicable obligations.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-forest">Your choices</h2>
          <p className="mt-2">
            You may contact the programme team to request access, correction,
            deletion or withdrawal of your submitted interest. You can browse
            the website without submitting either form.
          </p>
        </section>
      </Container>
    </>
  );
}
