import type { Metadata } from "next";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";
import { pageHeroImages } from "@/lib/page-hero-images";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Re-Skill Nigeria team.",
};
export default function Contact() {
  return (
    <>
      <PageIntro
        image={pageHeroImages.contact}
        title="Let's hear from you."
        description="Contact our team for programme information, registration assistance or partnership enquiries."
        label="Contact"
      />
      <Container className="grid gap-5 py-14 lg:grid-cols-3">
        <article className="rounded-2xl border border-stone-200 p-7">
          <Mail className="text-brand" size={30} />
          <h2 className="mt-5 text-xl font-bold">Email us</h2>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 block break-all text-brand hover:underline"
          >
            {site.email}
          </a>
        </article>
        <article className="rounded-2xl border border-stone-200 p-7">
          <Phone className="text-brand" size={30} />
          <h2 className="mt-5 text-xl font-bold">Call us</h2>
          <a
            href="tel:+2348082002997"
            className="mt-4 block text-brand hover:underline"
          >
            {site.phone}
          </a>
          <a
            href="tel:+2348102357563"
            className="mt-3 block text-brand hover:underline"
          >
            {site.phone2}
          </a>
        </article>
        <article className="rounded-2xl bg-cream p-7">
          <h2 className="text-xl font-bold">Partner with us</h2>
          <p className="mt-3 text-sm leading-6 text-stone-600">
            Tell us about your organisation and how you would like to
            contribute.
          </p>
          <div className="mt-5">
            <ButtonLink href="/partnerships#enquiry">
              Make an enquiry <ArrowUpRight size={16} />
            </ButtonLink>
          </div>
        </article>
      </Container>
    </>
  );
}
