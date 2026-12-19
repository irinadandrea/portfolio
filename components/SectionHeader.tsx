import { Reveal } from "./Reveal";

export function SectionHeader({ n, label, title }: { n: string; label: string; title: string }) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <p className="label flex items-center gap-3">
        <span className="text-accent-ink">( {n} )</span>
        <span className="h-px w-8 bg-line" />
        <span>{label}</span>
      </p>
      <h2 className="display mt-5 text-[clamp(2rem,9vw,6.5rem)]">{title}</h2>
    </Reveal>
  );
}
