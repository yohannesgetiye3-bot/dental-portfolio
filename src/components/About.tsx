import { Layers, ShieldCheck, Zap } from 'lucide-react';
import Reveal from '@/components/Reveal';

const principles = [
  { icon: Layers, label: 'Practical systems, not unnecessary complexity' },
  { icon: ShieldCheck, label: 'Reliability at the center of every workflow' },
  { icon: Zap, label: 'Efficiency gained through thoughtful organization' },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-neutral-200 bg-neutral-50">
      <div className="container-site grid items-center gap-16 py-24 lg:grid-cols-2 lg:py-32">
        <div>
          <Reveal>
            <p className="eyebrow">About Dentora</p>
            <h2 className="heading-xl mt-4 text-4xl sm:text-5xl">
              We Build Technology With a Purpose.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-neutral-600">
              Dentora is a healthcare technology company focused on building practical digital
              solutions for hospitals and dental clinics. Our goal is to replace fragmented,
              inefficient workflows with organized systems that make healthcare operations
              simpler and more effective.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="mt-10 space-y-4 border-t border-neutral-200 pt-8">
              {principles.map((p) => (
                <li key={p.label} className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900">
                    <p.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-neutral-700">{p.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="relative mx-auto grid max-w-md grid-cols-2 gap-4">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-3xl border border-neutral-200 bg-white/60"
            />
            {(
              [
                ['Administration', 'h-32'],
                ['Patients', 'h-40 mt-8'],
                ['Records', 'h-40'],
                ['Operations', 'h-32 mt-8'],
              ] as const
            ).map(([label, height], i) => (
              <div
                key={label}
                className={`relative flex items-end justify-between rounded-2xl border border-neutral-200 bg-white p-5 ${height}`}
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className="rounded-full bg-neutral-900"
                  style={{
                    width: 10,
                    height: 10,
                    opacity: i === 0 || i === 3 ? 0.9 : 0.35,
                  }}
                />
              </div>
            ))}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 flex items-center justify-center"
            >
              <div className="h-full w-px bg-neutral-200" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
