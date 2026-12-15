// components/sections/Hero.tsx
import Image from 'next/image';

const links = [
  { label: 'Email', href: 'mailto:enayala12@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/KIKW12' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/enayala' },
  { label: 'Résumé (PDF)', href: '/resume.pdf' },
];

export const Hero = () => (
  <section className="flex flex-col-reverse gap-8 pb-16 pt-10 sm:flex-row sm:items-end sm:justify-between md:pb-20 md:pt-16">
    <div className="max-w-xl">
      <p className="mb-5 text-sm text-secondary">
        <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" aria-hidden />
        Data · Back-end · Applied AI · Querétaro, MX
      </p>
      <h1 className="font-serif text-[1.35rem] leading-snug md:text-[1.6rem]">
        I build data pipelines, back-end systems and AI agents. Data engineer at{' '}
        <a href="https://www.satellitesonfire.com" target="_blank" rel="noopener noreferrer" className="link italic">
          Satellites on Fire
        </a>
        , co-founder of{' '}
        <a href="https://www.neuralharvest.com" target="_blank" rel="noopener noreferrer" className="link italic">
          Neural Harvest
        </a>
        , and Computer Science student at Tec de Monterrey.
      </h1>
      <nav aria-label="Profiles" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="link"
            {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </div>
    <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-sm md:h-40 md:w-32">
      <Image src="/portrait.jpg" alt="Enrique Ayala skiing, in black and white" fill sizes="128px" className="object-cover object-[50%_35%]" priority />
    </div>
  </section>
);
