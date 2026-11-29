import { Reveal } from "@/components/ui/Reveal";
import { expertiseItems } from "@/data/portfolio";

export function ExpertiseStrip() {
  return (
    <div className="border-b border-plum/10 bg-blush/35">
      <Reveal className="container-x flex flex-col gap-3 py-5 sm:flex-row sm:items-baseline sm:gap-6" y={12}>
        <p className="eyebrow shrink-0 text-plum">Core expertise</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink-soft">
          {expertiseItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
