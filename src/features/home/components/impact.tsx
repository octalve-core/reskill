import { Container } from "@/components/ui/container";
const goals = [
  ["1M", "Nigerians to train and certify"],
  ["250K", "Direct and indirect jobs targeted"],
  ["500", "Start-ups and MSMEs to support"],
  ["6", "Geopolitical zones for expansion"],
];
export function Impact() {
  return (
    <section className="bg-brand py-12 text-white sm:py-16">
      <Container>
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            The scale of our ambition.
          </h2>
          <p className="text-sm text-white/80">
            Programme goals, not results achieved
          </p>
        </div>
        <div className="grid grid-cols-2 divide-x divide-white/20 lg:grid-cols-4">
          {goals.map(([value, label], i) => (
            <div
              key={label}
              className={`py-5 ${i % 2 === 0 ? "pr-4 lg:px-6 lg:first:pl-0" : "pl-4 lg:px-6"}`}
            >
              <p className="text-[clamp(2.7rem,6vw,4.3rem)] font-bold leading-none tracking-[-0.06em] text-lime">
                {value}
              </p>
              <p className="mt-3 max-w-[170px] text-sm leading-5 text-white/90">
                {label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
