// components/sections/Skills.tsx
import { Section } from './Section';

const skills: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'C/C++', 'SQL', 'R', 'MATLAB', 'HTML/CSS'] },
  { label: 'Frameworks', items: ['FastAPI', 'Flask', 'Next.js', 'React', 'Node.js', 'Express', 'TensorFlow', 'scikit-learn', 'Pandas', 'NumPy'] },
  { label: 'Cloud & data', items: ['AWS (SAM, Lambda, DynamoDB, Aurora/PostGIS, AppSync, Cognito, SNS)', 'GCP', 'Google Earth Engine', 'PostgreSQL', 'Supabase', 'Firebase', 'Docker', 'Git', 'Playwright'] },
  { label: 'Focus', items: ['AI agent systems', 'machine learning', 'penetration testing & web security', 'real-time systems', 'full-stack development'] },
];

export const Skills = () => (
  <Section id="skills" number="05" title="Skills">
    <dl className="space-y-3">
      {skills.map((s) => (
        <div key={s.label} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-6">
          <dt className="text-sm text-secondary sm:pt-px">{s.label}</dt>
          <dd>{s.items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  </Section>
);
