// pages/projects/geneva.tsx
import Head from 'next/head';
import Link from 'next/link';
import { Layout } from '../../components/layout/Layout';
import { Section } from '../../components/sections/Section';

const meta = [
  { label: 'Client', value: 'Hospital Clínic de Barcelona, with IDIBAPS and Universitat de Barcelona' },
  { label: 'Role', value: 'Project director' },
  { label: 'Team', value: '11 students, Tec de Monterrey and ESEI' },
  { label: 'Timeline', value: '10 weeks, presented 14 Dec 2026' },
];

const problems = [
  {
    title: 'Hidden external dependencies',
    body: 'Several scoring components called public web APIs (literature, interaction networks, frequency lookups) at analysis time. If a service was slow or down, that component silently scored zero, so the same patient could rank differently on two different days.',
  },
  {
    title: 'Patient variants leaving the hospital',
    body: 'Those same calls sent variant positions and genes to third-party servers on every run: a GDPR problem for special-category data, and something the hospital could not justify.',
  },
  {
    title: 'No measurement',
    body: 'Nobody had a number for how the ranking actually behaved, so every change to the model was a guess. The engine and the report also carried two separate implementations of the scoring, which had already started to disagree.',
  },
];

const built = [
  {
    title: 'A real offline mode',
    body: 'A process-level network guard intercepts any socket connection during a run and aborts with an error naming the host that was attempted. Reference data (gnomAD constraint, regional constraint, HPO gene–phenotype tables, a local literature index) is downloaded and hash-verified once at install; after that a run makes zero network calls. A missing reference file stops the run instead of quietly scoring zero.',
  },
  {
    title: 'Verifiable reproducibility',
    body: 'Every run writes a manifest: git commit, exact command, Python and library versions, SHA-256 of every input, reference table and output, and the hash of the scoring configuration. A separate verifier recomputes all of it. A frozen “golden” ranking on a fully synthetic patient fails CI if any change moves a score at the sixth decimal place, so nobody, including us, can change the scoring by accident.',
  },
  {
    title: 'A single scoring engine',
    body: 'The HTML report now re-executes the same engine instead of carrying its own copy of the formulas, so there is no second implementation to drift.',
  },
  {
    title: 'One real scoring correction',
    body: 'The VCF reader was reading “Likely pathogenic” as “Pathogenic”. That is an input-parsing bug, not a science decision, so it was ours to fix. It is the only change that moves a score, and it moves it toward what the design always intended.',
  },
  {
    title: 'The end-to-end pipeline',
    body: 'nf-core/raredisease 3.1.2 with a custom profile so VEP emits exactly the fields GENEVA reads (ClinVar, REVEL, gnomAD), which had previously come out empty without warning. Proven from FASTQ to report on a laptop: 27 minutes for a chromosome-20 region of HG002, then 19 seconds of GENEVA over 7,067 variants, manifest verified. Configs for BSC’s MareNostrum 5 are written but were never run, because access never came.',
  },
  {
    title: 'The web application',
    body: 'The Flask app was rebuilt to run without internet (no CDN libraries, local hashed assets) and redesigned from a card dashboard into a patient work list, fully in Spanish. It has a new-analysis wizard that shows the equivalent CLI command, the run manifest on each patient page, a self-contained HTML report with a per-gene score breakdown and weights panel, and global search across genes, variants, patients and HPO terms. Screenshot-regression tests protect the UI.',
  },
  {
    title: 'Engineering hygiene',
    body: 'Exact-pinned dependencies with a lockfile, a Docker image, 273 automated tests, a protected main branch with required review and green CI, a pre-commit guard that blocks any patient data or sequencing file from entering git, and every branch tied to a Linear issue.',
  },
  {
    title: 'Documentation for the hospital',
    body: 'In Spanish: installation, operation, limitations, the VEP output contract, a validation protocol, a test log, a risk list and a post-v1 roadmap, plus written designs (not implementations) for scoring structural variants and literature evidence.',
  },
];

const stats = [
  { value: '45%', label: 'causal gene in the top 5, with ClinVar label' },
  { value: '4%', label: 'in the top 5 with the label masked (novel variant)' },
  { value: '0', label: 'network calls per run after install' },
  { value: '273', label: 'automated tests' },
];

const notClaimed = [
  'No clinical validation: everything ran on synthetic or public data, and no patient data entered the project.',
  'No cluster run on MareNostrum 5.',
  'No comparison with Exomiser yet; the scripts are ready but need a 50 GB machine.',
  'No user study of the interface.',
  'No recommendation to change the weights. The measured behaviour was reported; the decision is the hospital’s.',
];

const Dash = ({ children }: { children: React.ReactNode }) => (
  <li className="relative pl-4 before:absolute before:left-0 before:text-accent before:content-['–']">
    {children}
  </li>
);

export default function Geneva() {
  return (
    <Layout>
      <Head>
        <title>GENEVA · Enrique Ayala</title>
        <meta
          name="description"
          content="Case study: making Hospital Clínic de Barcelona's rare-disease variant-prioritisation engine offline, reproducible and measurable."
        />
      </Head>

      <article>
        <header className="pb-14 pt-10 md:pt-16">
          <Link href="/#projects" className="link text-sm text-secondary">
            ← All projects
          </Link>
          <p className="mb-4 mt-10 text-sm text-secondary">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" aria-hidden />
            Case study · Oct — Dec 2026
          </p>
          <h1 className="max-w-2xl font-serif text-[1.6rem] leading-snug md:text-[2rem]">
            GENEVA v1: turning a hospital&apos;s rare-disease gene-ranking prototype into a tool it
            can run offline, audit and measure.
          </h1>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label} className="border-l border-rule pl-4">
                <dt className="text-sm text-secondary">{m.label}</dt>
                <dd className="mt-0.5 text-sm">{m.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <Section id="context" number="01" title="Context">
          <div className="max-w-prose space-y-4">
            <p>
              GENEVA is a variant-prioritisation engine owned by Hospital Clínic de Barcelona. It is
              used for patients with undiagnosed rare diseases: after sequencing, a patient has
              thousands of genetic variants, and a geneticist has to find the one that explains the
              disease. GENEVA takes the annotated variants plus the patient&apos;s symptoms (HPO
              terms) and produces a ranked list of candidate genes. Clinicians act on that ranking,
              which is why everything about it has to be trustworthy.
            </p>
            <p className="text-secondary">
              The engagement was a ten-week exchange project, run through a
              digital-transformation-in-medicine seminar at ESEI International Business School. As
              project director I set the technical plan, ran the board and the review process, did
              a large share of the core engineering, and presented to the hospital with the full
              team.
            </p>
          </div>
        </Section>

        <Section id="problem" number="02" title="The problem">
          <p className="mb-6 max-w-prose">
            The hospital had a working Python prototype, but three things made it hard to rely on.
          </p>
          <dl className="space-y-5">
            {problems.map((p) => (
              <div key={p.title} className="max-w-prose">
                <dt className="font-medium">{p.title}</dt>
                <dd className="mt-1 text-secondary">{p.body}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="rule" number="03" title="Ground rule">
          <p className="max-w-prose font-serif text-xl leading-snug">
            We decided on day one not to touch the science.
          </p>
          <p className="mt-4 max-w-prose text-secondary">
            The eleven scoring components and their weights stayed exactly as the hospital designed
            them. Our job was to make the system reproducible, measurable and private, and to report
            what we observed about scoring behaviour rather than change it. The rule was written
            into the contributor guide and enforced by a test.
          </p>
        </Section>

        <Section id="built" number="04" title="What we built">
          <dl className="space-y-6">
            {built.map((b) => (
              <div key={b.title} className="max-w-prose">
                <dt className="font-medium">{b.title}</dt>
                <dd className="mt-1 text-secondary">{b.body}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="benchmark" number="05" title="Benchmark">
          <p className="max-w-prose">
            The first number the tool ever had. One hundred simulated cases: a known pathogenic
            ClinVar variant spiked into a public exome (GIAB HG002, ~23,700 background variants),
            each with five to ten HPO terms, and each run twice, with the ClinVar label and with it
            masked.
          </p>
          <dl className="my-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded bg-muted p-4">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-serif text-3xl">{s.value}</span>
                  <span className="mt-1 block text-[13px] leading-snug text-secondary">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="max-w-prose space-y-4 text-secondary">
            <p>
              On the 80 autosomal cases, by inheritance pattern, the causal gene reached the top
              five in 88% of compound-heterozygous, 79% of recessive homozygous and 8% of dominant
              cases.
            </p>
            <p>
              It is a baseline, not a clinical validation, but it surfaced things nobody had seen: a
              structural gap between recessive and dominant cases, and a background gene (LILRB3)
              that tops 91 of 100 cases because of a homozygous stop variant absent from gnomAD.
              Both were documented and left to the hospital to decide.
            </p>
          </div>
        </Section>

        <Section id="limits" number="06" title="Not claimed">
          <ul className="max-w-prose space-y-2 text-secondary">
            {notClaimed.map((n) => (
              <Dash key={n}>{n}</Dash>
            ))}
          </ul>
        </Section>

        <Section id="outcome" number="07" title="Outcome">
          <div className="max-w-prose space-y-4">
            <p className="font-serif text-xl leading-snug">
              The hospital went from a prototype that depended on the internet being up to a tool
              it can install, run offline, audit months later, and measure against a fixed baseline
              before any future change.
            </p>
            <p className="text-secondary">
              And eleven people with backgrounds from software engineering to business delivered it
              together, each presenting their own part, which was a goal in itself.
            </p>
          </div>
          <Link href="/#projects" className="link mt-10 inline-block text-sm">
            ← Back to all projects
          </Link>
        </Section>
      </article>
    </Layout>
  );
}
