'use client';

import { gameDevItems, gameDevPhilosophy } from '@/data/gamedev';
import { Reveal } from '../ui/RevealText';
import { ScrambleText } from '../ui/ScrambleText';
import { Cursor } from '../ui/Cursor';
import { Section } from '../ui/Section';

const statusColors = {
  shipped: 'bg-cyan/20 text-cyan border-cyan/30',
  building: 'bg-ember/20 text-ember border-ember/30',
  concept: 'bg-paper/10 text-mute border-line-strong',
} as const;

const statusLabel = {
  shipped: 'SHIPPED',
  building: 'BUILDING',
  concept: 'CONCEPT',
} as const;

export function GameDevTools() {
  return (
    <Section id="gamedev" index="03" label="GAME DEV TOOLS">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-5">
          <p className="text-[clamp(1.75rem,4vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em] text-paper">
            {gameDevPhilosophy.headline}
          </p>
          <p className="mt-6 text-base leading-relaxed text-paper/85 md:text-lg">
            {gameDevPhilosophy.body}
          </p>
          <div className="mt-6">
            <p className="label text-cyan">
              <ScrambleText text="> UNREASONABLE TIME INVESTED" trigger="view" />
              <Cursor />
            </p>
          </div>
        </Reveal>

        <div className="md:col-span-7">
          <div className="space-y-4">
            {gameDevItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="group relative border border-line bg-scrim/30 p-5 transition-colors duration-300 hover:border-line-strong hover:bg-scrim/50 md:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-lg font-medium tracking-[-0.02em] text-paper md:text-xl">
                      {item.title}
                    </h3>
                    <span
                      className={`label inline-flex items-center border px-2 py-0.5 ${statusColors[item.status]}`}
                    >
                      {statusLabel[item.status]}
                    </span>
                  </div>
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

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(115,191,196,0.06), transparent 60%)',
                    }}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
