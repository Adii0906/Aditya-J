'use client';

import { approachItems } from '@/data/approach';
import { Reveal } from '../ui/RevealText';
import { ScrambleText } from '../ui/ScrambleText';
import { Section } from '../ui/Section';

export function Approach() {
  return (
    <Section id="approach" index="03" label="WHAT I WORK ON">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-5">
          <p className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em] text-paper">
            Agents, tools, and
            the stuff in between.
          </p>
          <p className="mt-6 text-base leading-relaxed text-paper/85 md:text-lg">
            Most of my time goes into agentic AI and developer tools.
            I like building things that sit between an LLM and a real workflow
            &mdash; the parts that make an agent actually useful instead of just impressive.
          </p>
        </Reveal>

        <div className="md:col-span-7">
          <div className="space-y-4">
            {approachItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="group relative border border-line bg-scrim/30 p-5 transition-colors duration-300 hover:border-line-strong hover:bg-scrim/50 md:p-6">
                  <h3 className="text-lg font-medium tracking-[-0.02em] text-paper md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{item.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <ScrambleText
                          text={tag}
                          trigger="hover"
                          duration={280}
                          className="label inline-flex min-h-7 items-center border border-line px-2 text-paper/80 transition-colors hover:border-cyan/40 hover:text-cyan"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
