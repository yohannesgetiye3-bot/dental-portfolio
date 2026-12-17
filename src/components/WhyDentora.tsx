import { Workflow, FolderKanban, Network, TrendingUp } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const benefits = [
  {
    icon: Workflow,
    title: 'Simplified Operations',
    description: 'Reduce administrative complexity through organized digital workflows.',
  },
  {
    icon: FolderKanban,
    title: 'Better Organization',
    description: 'Keep essential patient and operational information structured.',
  },
  {
    icon: Network,
    title: 'Connected Workflows',
    description: 'Bring important clinic activities into one organized system.',
  },
  {
    icon: TrendingUp,
    title: 'Built to Scale',
    description: 'Technology designed to grow alongside healthcare institutions.',
  },
];

export default function WhyDentora() {
  return (
    <section id="why" className="scroll-mt-16 border-t border-neutral-200">
      <div className="container-site py-24 lg:py-32">
        <SectionHeading
          eyebrow="Why Dentora"
          title="Designed Around the Way Healthcare Works."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 100} className="h-full">
              <div className="flex h-full flex-col bg-white p-8 transition-colors duration-300 hover:bg-neutral-50">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 text-neutral-900">
                  <benefit.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-sm font-bold uppercase tracking-[0.12em] text-neutral-900">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {benefit.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
