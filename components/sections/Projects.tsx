// components/sections/Projects.tsx
import Link from 'next/link';
import { Project } from '../../types';
import { Section } from './Section';

const featured: Project[] = [
  {
    title: 'GENEVA',
    event: 'Hospital Clínic de Barcelona',
    date: 'Oct — Dec 2026',
    description:
      'Project director for an 11-person team that made the hospital\'s rare-disease variant-prioritisation engine something clinicians can rely on: fully offline runs with no patient data leaving the hospital, verifiable run manifests, a single scoring engine, and the first benchmark the tool ever had.',
    technologies: ['Python', 'Flask', 'Nextflow (nf-core/raredisease)', 'VEP', 'Docker'],
    caseStudy: '/projects/geneva',
    wide: true,
  },
  {
    title: 'OrbitGrow',
    event: 'START Hack',
    date: 'Mar 2026',
    description:
      'Five specialized AI agents, coordinated by a sol-loop planner, run a Martian greenhouse that feeds four astronauts for a 450-day mission. Every decision is grounded in the Syngenta MCP knowledge base, with a React digital twin streaming live over WebSockets.',
    technologies: ['Python', 'FastAPI', 'React', 'AWS SAM', 'Lambda', 'DynamoDB'],
    github: 'https://github.com/KIKW12/OrbitGrow_StartHack',
  },
  {
    title: 'Sentinel',
    event: 'TreeHacks, Stanford',
    date: 'Feb 2026',
    description:
      'Autonomous penetration testing: a swarm of 10 AI agents handles reconnaissance, SQLi/XSS fuzzing, CORS and header audits, plus a Playwright red-team agent. A live dashboard grades targets A–F and Gemini writes remediation reports with OWASP references.',
    technologies: ['Python', 'Flask', 'asyncio', 'Next.js', 'Gemini', 'Playwright', 'Supabase'],
    github: 'https://github.com/KIKW12/sentinelTH2026',
  },
  {
    title: 'Prometheus',
    date: 'Oct 2025',
    description:
      'Conversational recruiting on Gemini 2.5 Flash that narrows candidates over a multi-turn dialogue, scores fit 0–100 with transferable-skill matching, and reaches people on WhatsApp. Cut candidate discovery from 3–5 days to about 2 minutes.',
    technologies: ['Python', 'Flask', 'Next.js', 'Gemini 2.5', 'Firebase', 'Twilio'],
    github: 'https://github.com/KIKW12/Prometheus',
    link: 'https://prometheus.enayala.dev',
  },
  {
    title: 'Bloombly',
    event: 'NASA Space Apps',
    date: 'Oct 2025',
    description:
      'Predicts wildflower blooms from NASA MODIS and SMAP data using 31+ ecological features over 73 years of climate records. Gradient boosting reaches 0.72–0.85 ROC-AUC (cherry blossoms within ±3 days), with 90-day forecasts on a 3D globe.',
    technologies: ['Python', 'Flask', 'TensorFlow', 'Earth Engine'],
    github: 'https://github.com/KIKW12/bloombly',
    link: 'https://bloomly.earth',
  },
];

const earlier: Project[] = [
  {
    title: 'Via Alta',
    description: 'Enrollment system with genetic-algorithm scheduling; cut manual processing by 80%.',
    technologies: ['Next.js', 'PostgreSQL'],
    github: 'https://github.com/KIKW12/via_alta',
  },
  {
    title: 'Marsquakes Detection',
    description:
      '2nd place, NASA Space Apps Querétaro 2024. Unsupervised model that identifies marsquakes in InSight Lander seismic data, plus an energy-optimization approach for the lander.',
    technologies: ['Python'],
    github: 'https://github.com/KIKW12/Seismic-Detection-in-Space',
  },
  {
    title: 'COVID-19 Variant Analysis',
    description: 'Phylogenetic and statistical analysis of 10+ SARS-CoV-2 variants.',
    technologies: ['R'],
    github: 'https://github.com/KIKW12/covid-variants-analysis',
  },
  {
    title: 'Password Generator',
    description: 'Cryptographically secure generator in C++ with Strategy and Template Method patterns.',
    technologies: ['C++'],
    github: 'https://github.com/KIKW12/Password-Generator-CPP',
  },
];

export const Projects = () => (
  <Section id="projects" number="03" title="Projects">
    <ul className="grid gap-3 sm:grid-cols-2">
      {featured.map((p) => {
        const href = p.caseStudy ?? p.link ?? p.github;
        const external = !p.caseStudy;
        return (
          <li
            key={p.title}
            className={`relative flex flex-col rounded bg-muted p-5 transition-colors focus-within:bg-hover hover:bg-hover ${
              p.wide ? 'sm:col-span-2' : ''
            }`}
          >
            <p className="mb-2 text-[13px] text-secondary">
              {[p.event, p.date].filter(Boolean).join(' · ')}
            </p>
            <h3 className="font-medium">
              {/* Stretched link: whole card is clickable, inner links stay reachable */}
              {external ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0 after:content-[''] hover:text-accent focus-visible:outline-none"
                >
                  {p.title}
                  <span className="ml-1.5 text-secondary" aria-hidden>↗</span>
                </a>
              ) : (
                <Link
                  href={href!}
                  className="after:absolute after:inset-0 after:content-[''] hover:text-accent focus-visible:outline-none"
                >
                  {p.title}
                  <span className="ml-1.5 text-secondary" aria-hidden>→</span>
                </Link>
              )}
            </h3>
            <p className={`mt-2 flex-1 text-sm leading-relaxed text-secondary ${p.wide ? 'max-w-prose' : ''}`}>
              {p.description}
            </p>
            <p className="mt-4 text-[13px] text-secondary">{p.technologies.join(' · ')}</p>
            {p.caseStudy && (
              <span className="mt-3 text-sm text-primary" aria-hidden>
                Read the case study
              </span>
            )}
            {p.link && p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link relative z-10 mt-3 self-start text-sm"
              >
                Source code
              </a>
            )}
          </li>
        );
      })}
    </ul>

    <h3 className="mb-3 mt-10 text-sm text-secondary">Earlier work</h3>
    <ul className="divide-y divide-rule border-y border-rule">
      {earlier.map((p) => (
        <li key={p.title} className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr] sm:gap-6">
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="link self-start">
            {p.title}
          </a>
          <span className="text-sm text-secondary">{p.description}</span>
        </li>
      ))}
    </ul>
  </Section>
);
