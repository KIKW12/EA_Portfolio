// components/sections/About.tsx
import { Section } from './Section';

const highlights = [
  { label: 'Dedalus Break In', value: '1 of 20 founders from 1,000+ applicants' },
  { label: 'NASA Space Apps', value: '2nd place, Querétaro 2024' },
  { label: 'GPA', value: '96.35 / 100 (3.9 / 4.0)' },
];

export const About = () => (
  <Section id="about" number="01" title="About">
    <div className="max-w-prose space-y-4">
      <p>
        I&apos;m a Computer Science student at Tec de Monterrey, minoring in Cybersecurity.
        I work where data engineering, back-end infrastructure and applied machine learning
        meet, usually on problems tied to the physical world: wildfires, crops, satellites.
      </p>
      <p className="text-secondary">
        Right now I build wildfire emissions and hotspot pipelines at Satellites on Fire. Before
        that I co-founded Neural Harvest, an AgTech startup where I led a team of 10 engineers and
        took part in the Dedalus Break In residency in San Francisco. Most recently I directed
        an 11-person team rebuilding a rare-disease gene-ranking engine for Hospital Clínic de
        Barcelona. In between I build multi-agent AI systems at hackathons like TreeHacks and
        START Hack.
      </p>
    </div>
    <dl className="mt-8 grid gap-4 sm:grid-cols-3">
      {highlights.map((f) => (
        <div key={f.label} className="border-l border-rule pl-4">
          <dt className="text-sm text-secondary">{f.label}</dt>
          <dd className="mt-0.5">{f.value}</dd>
        </div>
      ))}
    </dl>
  </Section>
);
