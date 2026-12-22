"use client";
import { useState } from "react";
import { categories, programmes } from "@/lib/programmes";
import { ProgrammeCard } from "./programme-card";
export function Catalogue() {
  const [category, setCategory] =
    useState<(typeof categories)[number]>("All programmes");
  const [query, setQuery] = useState("");
  const items = programmes.filter(
    (p) =>
      (category === "All programmes" || p.category === category) &&
      (p.title + " " + p.description)
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap gap-2" aria-label="Filter programmes">
          {categories.map((c) => (
            <button
              type="button"
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${category === c ? "border-brand bg-brand text-white" : "border-stone-200 bg-white text-stone-700 hover:border-brand"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="flex w-full max-w-sm flex-col gap-1 text-sm font-semibold">
          Search programmes
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. digital marketing"
            type="search"
            className="rounded-lg border border-stone-300 px-4 py-3 font-normal focus:outline-2 focus:outline-brand"
          />
        </label>
      </div>
      <p aria-live="polite" className="mt-5 text-sm text-stone-600">
        {items.length} {items.length === 1 ? "pathway" : "pathways"}
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => (
          <ProgrammeCard key={p.slug} programme={p} />
        ))}
      </div>
      {!items.length && (
        <p className="mt-10 rounded-xl bg-cream p-6">
          No matching pathways. Try another search or filter.
        </p>
      )}
    </>
  );
}
