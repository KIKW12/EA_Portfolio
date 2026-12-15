// components/sections/Education.tsx
import { Section } from './Section';

export const Education = () => (
  <Section id="education" number="04" title="Education">
    <div className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
      <p className="whitespace-nowrap text-sm tabular-nums text-secondary sm:pt-0.5">Expected Jun 2027</p>
      <div>
        <h3 className="font-medium">B.S. Computer Science, Minor in Cybersecurity</h3>
        <p className="text-sm text-secondary">Tecnológico de Monterrey · Querétaro, MX</p>
        <ul className="mt-3 space-y-1 text-secondary">
          <li className="relative pl-4 before:absolute before:left-0 before:text-accent before:content-['–']">
            GPA 96.35 / 100 (3.9 / 4.0) · Academic Talent Scholarship
          </li>
          <li className="relative pl-4 before:absolute before:left-0 before:text-accent before:content-['–']">
            Coursework: Data Structures &amp; Algorithms, Object-Oriented Programming, IoT
            Implementation, Computational Thinking
          </li>
        </ul>
      </div>
    </div>
  </Section>
);
