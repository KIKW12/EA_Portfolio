// components/sections/Experience.tsx
import { ExperienceType } from '../../types';
import { Section } from './Section';

const experienceData: ExperienceType[] = [
  {
    title: 'Data Scientist / Engineer',
    company: 'Satellites on Fire',
    kind: 'Climate tech',
    location: 'Remote',
    date: 'May 2026 — Now',
    website: 'https://www.satellitesonfire.com',
    description: [
      'Led the design of a serverless AWS pipeline (Lambda, Aurora/PostGIS, SAM) that quantifies wildfire CO₂ emissions across 22,000+ detected fire clusters, using the Seiler–Crutzen combustion model with GFED5 biome data',
      'Corrected a 1.7–2.7× burned-area overestimate by replacing convex hulls with concave hulls (α = 0.1), tightening cluster polygons to true hotspot footprints',
      'Eliminated fire radiative power double-counting by sourcing only polar-orbiting instruments (MODIS, VIIRS via NASA FIRMS) instead of overlapping geostationary data (GOES, Meteosat)',
      'Built hotspot ingestion from GOES and NASA FIRMS into a spatiotemporal clustering engine, served through FastAPI and AppSync GraphQL APIs with Cognito auth and SNS alerts',
    ],
  },
  {
    title: 'CTO & Co-founder',
    company: 'Neural Harvest',
    kind: 'AgTech',
    location: 'Querétaro, MX',
    date: 'Feb 2025 — Dec 2026',
    website: 'https://www.neuralharvest.com',
    description: [
      'Selected for the Dedalus Break In residency in San Francisco: 1 of 20 founders chosen from 1,000+ applicants across 13 countries',
      'Led a precision-agriculture platform combining satellite imagery with ML crop simulation, monitoring ~1,000 hectares across 20 pilot fields',
      'Architected 25 microservices processing ~100 GB of multispectral satellite data daily; containerized deployment cut infrastructure cost by ~32%',
      'Managed a team of 10 engineers and shipped RBAC, real-time IoT field-sensor monitoring and automated communication with pilot farmers',
    ],
  },
];

export const Experience = () => (
  <Section id="experience" number="02" title="Experience">
    <ol className="space-y-9">
      {experienceData.map((exp) => (
        <li key={exp.title} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
          <p className="whitespace-nowrap text-sm tabular-nums text-secondary sm:pt-0.5">{exp.date}</p>
          <div>
            <h3 className="font-medium">
              {exp.title}
              <span className="font-normal text-secondary">
                {' · '}
                {exp.website ? (
                  <a href={exp.website} target="_blank" rel="noopener noreferrer" className="link">
                    {exp.company}
                  </a>
                ) : (
                  exp.company
                )}
              </span>
            </h3>
            <p className="text-sm text-secondary">
              {[exp.kind, exp.location].filter(Boolean).join(' · ')}
            </p>
            <ul className="mt-2 space-y-1 text-secondary">
              {exp.description.map((d) => (
                <li key={d} className="relative pl-4 before:absolute before:left-0 before:text-accent before:content-['–']">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  </Section>
);
