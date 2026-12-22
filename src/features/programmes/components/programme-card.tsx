import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  CodeXml,
  Globe,
  Megaphone,
  Monitor,
  Palette,
  ShieldCheck,
} from "lucide-react";
import type { Programme } from "@/lib/programmes";
const icons = {
  monitor: Monitor,
  brain: BrainCircuit,
  shield: ShieldCheck,
  chart: ChartNoAxesCombined,
  code: CodeXml,
  design: Palette,
  megaphone: Megaphone,
  globe: Globe,
};
const colors = {
  Foundations: "bg-cream text-brand",
  Technology: "bg-emerald-50 text-emerald-800",
  Creative: "bg-orange-50 text-orange-800",
  Business: "bg-lime/40 text-forest",
};
export function ProgrammeCard({ programme: p }: { programme: Programme }) {
  const Icon = icons[p.icon];
  return (
    <Link
      href={`/programmes/${p.slug}`}
      className="group flex h-full flex-col rounded-xl border border-stone-200 bg-white p-6 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-brand"
    >
      <div className="flex items-start justify-between gap-3">
        <span className={`inline-flex rounded-xl p-3 ${colors[p.category]}`}>
          <Icon size={28} strokeWidth={1.7} />
        </span>
        <ArrowUpRight
          size={20}
          className="text-brand transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-brand">
        {p.category}
      </p>
      <h3 className="mt-2 text-xl font-bold leading-tight tracking-tight text-forest">
        {p.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-stone-600">{p.description}</p>
      <span className="mt-auto pt-5 text-sm font-semibold text-brand">
        Explore pathway
      </span>
    </Link>
  );
}
