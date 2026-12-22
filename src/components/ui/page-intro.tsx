import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "./container";
export function PageIntro({
  title,
  description,
  label,
}: {
  title: string;
  description: string;
  label: string;
}) {
  return (
    <section className="overflow-hidden bg-forest text-white">
      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div
          className="absolute -right-20 -top-40 h-[420px] w-[420px] rounded-full border-[48px] border-white/5"
          aria-hidden="true"
        />
        <nav
          aria-label="Breadcrumb"
          className="relative mb-7 flex items-center gap-2 text-sm text-white/75"
        >
          <Link href="/" className="hover:text-lime">
            Home
          </Link>
          <ChevronRight size={15} />
          <span className="text-lime">{label}</span>
        </nav>
        <h1 className="relative max-w-3xl text-4xl font-bold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="relative mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-xl">
          {description}
        </p>
      </Container>
    </section>
  );
}
