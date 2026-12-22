import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Container } from "../ui/container";
import { site } from "@/lib/site";
const groups = [
  {
    title: "Explore",
    links: [
      ["About us", "/about"],
      ["Training programmes", "/programmes"],
      ["Projects and roadmap", "/projects"],
      ["Partnerships", "/partnerships"],
    ],
  },
  {
    title: "Get involved",
    links: [
      ["Register interest", "/register"],
      ["Become a partner", "/partnerships#enquiry"],
      ["Contact us", "/contact"],
      ["Privacy notice", "/privacy"],
    ],
  },
] as const;
export function Footer() {
  return (
    <footer className="bg-black text-white [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-lime">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-9 py-12 lg:grid-cols-[1.3fr_.8fr_.8fr_1.2fr] lg:gap-10 lg:py-14">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex rounded-lg bg-white p-2">
            <Image
              src="/images/logo.webp"
              width={128}
              height={86}
              alt="Re-Skill Nigeria"
              className="h-20 w-auto object-contain"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/75">
            Empowering people. Creating opportunities. Transforming Nigeria.
          </p>
          <p className="mt-4 text-xs leading-5 text-white/65">
            An initiative of {site.founder}, in strategic partnership with{" "}
            {site.strategicPartner}.
          </p>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="mb-5 text-base font-semibold">{g.title}</h2>
            <ul className="space-y-3">
              {g.links.map(([name, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/75 hover:text-lime hover:underline"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-5 font-semibold">Contact</h2>
          <a
            href={`mailto:${site.email}`}
            className="flex min-w-0 gap-2 text-sm text-white/75 hover:text-lime"
          >
            <Mail size={17} className="shrink-0 text-lime" />
            <span className="min-w-0 wrap-anywhere">{site.email}</span>
          </a>
          <a
            href="tel:+2348082002997"
            className="mt-4 flex items-center gap-2 text-sm text-white/75 hover:text-lime"
          >
            <Phone size={17} className="text-lime" />
            {site.phone}
          </a>
          <a
            href="tel:+2348102357563"
            className="mt-3 block pl-6 text-sm text-white/75 hover:text-lime"
          >
            {site.phone2}
          </a>
          <a
            href="https://www.jacgroupofcompanies.com"
            className="mt-4 inline-flex items-center gap-1 text-sm text-lime"
          >
            JAC Group <ArrowUpRight size={14} />
          </a>
        </div>
      </Container>
      <div className="border-t border-white/15">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-white/65">
          <span>
            © {new Date().getFullYear()} Re-Skill Nigeria. All rights reserved.
          </span>
          <span>
            Developed by{" "}
            <a
              href="https://octalve.com"
              className="font-semibold text-lime transition-colors hover:text-white hover:underline"
            >
              Octalve Holding
            </a>
          </span>
        </Container>
      </div>
    </footer>
  );
}
