export function SectionHeading({
  label,
  title,
  description,
}: {
  label?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      {label && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-brand">
          {label}
        </p>
      )}
      <h2 className="text-3xl font-bold leading-tight tracking-[-0.04em] text-forest sm:text-4xl lg:text-[44px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
