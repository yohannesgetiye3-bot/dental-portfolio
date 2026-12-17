import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const steps = [
  {
    number: '01',
    title: 'Understand',
    description: "We learn about your institution's workflow and challenges.",
  },
  {
    number: '02',
    title: 'Design',
    description: 'We develop a solution around your operational needs.',
  },
  {
    number: '03',
    title: 'Implement',
    description: 'We configure and introduce the system into your workflow.',
  },
  {
    number: '04',
    title: 'Support',
    description: 'We provide ongoing assistance and improvements.',
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-16 border-t border-neutral-200">
      <div className="container-site py-24 lg:py-32">
        <SectionHeading eyebrow="How We Work" title="A Clear, Practical Process." />

        <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 100}>
              <li className="group relative flex h-full flex-col border-t-2 border-neutral-900 pt-6">
                <span className="text-sm font-semibold tracking-[0.2em] text-neutral-400 transition-colors group-hover:text-neutral-900">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-neutral-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
