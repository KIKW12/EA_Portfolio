// components/sections/Section.tsx
interface SectionProps {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}

export const Section = ({ id, number, title, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="grid scroll-mt-6 gap-5 border-t border-rule py-12 md:grid-cols-[9rem_1fr] md:gap-8"
  >
    <h2 id={`${id}-title`} className="text-sm font-medium">
      <span className="mr-3 tabular-nums text-accent">{number}</span>
      {title}
    </h2>
    <div className="min-w-0">{children}</div>
  </section>
);
