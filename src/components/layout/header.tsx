"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container } from "../ui/container";
import { ButtonLink } from "../ui/button";
import { MobileNavigation } from "./mobile-navigation";
import { navigation } from "./navigation";

export function Header() {
  const path = usePathname();
  const active = (href: string) =>
    href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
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
        <Link href="/" aria-label="Re-Skill Nigeria home" className="shrink-0">
          <Image
            preload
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
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href) ? "page" : undefined}
              className={`border-b-2 py-2 text-[14px] font-semibold transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-brand ${active(item.href) ? "border-brand text-brand" : "border-transparent text-stone-700"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/register">
            Register interest <ArrowUpRight size={16} />
          </ButtonLink>
        </div>
        <MobileNavigation items={navigation} activePath={path} />
      </Container>
    </header>
  );
}
