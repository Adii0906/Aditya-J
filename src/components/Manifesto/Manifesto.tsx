'use client';

import { motion } from 'motion/react';
import { RevealText } from '../ui/RevealText';

const lines = [
  'I find problems worth obsessing over.',
  'I dig through documentation, references, and source code until things make sense.',
  'I vibe-code, experiment, break things, and figure them out along the way.',
  'I don\'t need to know everything before I start building.',
  'I learn by shipping.',
];

export function Manifesto() {
  return (
    <section
      id="manifesto"
      aria-label="Manifesto"
      className="container-x py-20 md:py-32"
    >
      <div className="relative overflow-hidden border border-line bg-scrim/20 px-5 py-12 md:px-12 md:py-20">
        <div className="relative z-10">
          <p className="label text-cyan mb-8 md:mb-12">MANIFESTO</p>
          <div className="space-y-4 md:space-y-6">
            {lines.map((line, i) => (
              <RevealText
                key={i}
                as="p"
                text={line}
                delay={i * 0.12}
                className="text-[clamp(1.25rem,3.5vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-paper/70"
              />
            ))}
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full md:h-[28rem] md:w-[28rem]"
          style={{
            background: 'radial-gradient(circle, rgba(115,191,196,0.12) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full md:h-80 md:w-80"
          style={{
            background: 'radial-gradient(circle, rgba(255,129,10,0.08) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
        />
      </div>
    </section>
  );
}
