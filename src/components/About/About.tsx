import { site } from '@/data/site';
import { Reveal, RevealText } from '../ui/RevealText';
import { Section } from '../ui/Section';

const info = [
  { key: 'Education', lines: [site.education.degree, site.education.institute] },
  { key: 'Current focus', lines: ['Agentic AI / LLM Workflows / Developer Tools'] },
  { key: 'Location', lines: [site.location] },
];

const stats = [
  { number: '1500+', label: 'PyPI downloads' },
  { number: '145+', label: 'Extension users' },
  { number: '6+', label: 'Merged PRs' },
];

export function About() {
  return (
    <Section id="about" index="01" label="ABOUT">
      <RevealText
        as="p"
        text={'I follow the weird idea\nuntil it works.'}
        className="max-w-[18ch] text-[clamp(2.1rem,6.2vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.045em] text-paper md:max-w-none"
      />

      <Reveal>
        <div className="mt-10 grid grid-cols-3 gap-4 border border-line bg-scrim/30 p-4 md:mt-14 md:gap-8 md:p-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="font-mono text-2xl font-semibold tracking-tight text-cyan md:text-4xl">{s.number}</p>
              <p className="label mt-1 text-faint">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-6 lg:col-span-5">
          <div className="space-y-5 text-base leading-relaxed text-paper/85 md:text-lg">
            <p>
              Self-grind developer. I build agentic AI systems and developer tools&mdash;mostly
              with Python, LangChain, LangGraph, and FastAPI. React and TypeScript when things
              need a face. I pick up whatever the problem needs and figure it out along the way.
            </p>
            <p>
              I like building things that actually get used. My{' '}
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper underline decoration-line-strong underline-offset-4 hover:decoration-paper"
              >
                GitHub
              </a>{' '}
              is a mix of practical projects, weird experiments, and stuff I learned by
              breaking things instead of watching tutorials.{' '}
              <a
                href="https://devstreak-website.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper underline decoration-line-strong underline-offset-4 hover:decoration-paper"
              >
                DevStreak
              </a>{' '}
              is in friends&apos; hands.{' '}
              <a
                href="https://contriblyy-xgkj.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper underline decoration-line-strong underline-offset-4 hover:decoration-paper"
              >
                Contribly
              </a>{' '}
              finds open-source issues worth your time.
            </p>
            <p>
              Currently looking for remote roles in AI engineering or software engineering.
            </p>
          </div>
        </Reveal>

        <Reveal className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9" delay={0.1}>
          <dl className="divide-y divide-line border-y border-line">
            {info.map((row) => (
              <div key={row.key} className="grid gap-1.5 py-4">
                <dt className="label text-faint">{row.key}</dt>
                {row.lines.map((l) => (
                  <dd key={l} className="text-[0.95rem] leading-snug text-paper">
                    {l}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
