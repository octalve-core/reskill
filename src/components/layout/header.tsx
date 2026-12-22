"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Container } from "../ui/container";
import { ButtonLink } from "../ui/button";
const nav = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Programmes", href: "/programmes" },
  { label: "Projects", href: "/projects" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Contact", href: "/contact" },
];
export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const active = (href: string) =>
    href === "/" ? path === "/" : path.startsWith(href);
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white">
      <div className="bg-forest text-white">
        <Container className="flex items-center justify-between gap-3 py-2 text-[11px] sm:text-xs">
          <span>A national skills development initiative</span>
          <Link
            href="/partnerships"
            className="flex shrink-0 items-center gap-1 font-semibold text-lime hover:underline"
          >
            Partner with us <ArrowUpRight size={13} />
          </Link>
        </Container>
      </div>
      <Container className="flex h-[76px] items-center justify-between gap-5">
        <Link
          href="/"
          aria-label="Re-Skill Nigeria home"
          onClick={() => setOpen(false)}
          className="shrink-0"
        >
          <Image
            priority
            src="/images/logo.webp"
            width={125}
            height={84}
            alt="Re-Skill Nigeria — Learn, Innovate, Lead"
            className="h-[62px] w-auto object-contain"
          />
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`border-b-2 py-2 text-[14px] font-semibold transition-colors hover:text-brand ${active(n.href) ? "border-brand text-brand" : "border-transparent text-stone-700"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/register">
            Register interest <ArrowUpRight size={16} />
          </ButtonLink>
        </div>
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-stone-200 p-3 text-forest lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-stone-100 bg-white lg:hidden"
        >
          <Container className="flex flex-col gap-1 pb-6 pt-3">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                aria-current={active(n.href) ? "page" : undefined}
                className={`rounded-lg px-4 py-3 font-medium ${active(n.href) ? "bg-cream text-brand" : "text-ink"}`}
              >
                {n.label}
              </Link>
            ))}
            <div onClick={() => setOpen(false)} className="mt-2">
              <ButtonLink href="/register" className="w-full">
                Register interest <ArrowUpRight size={16} />
              </ButtonLink>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
