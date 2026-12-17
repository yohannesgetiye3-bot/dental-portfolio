import { Check } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const solutions = [
  {
    id: '01',
    title: 'Hospital Management System',
    description:
      'An integrated digital platform designed to simplify hospital administration, patient management, appointments, records, and everyday operations.',
    features: [
      'Patient Registration & Management',
      'Appointment Scheduling',
      'Digital Patient Records',
      'Staff & Department Management',
      'Operational Reporting',
    ],
  },
  {
    id: '02',
    title: 'Dental Clinic Management System',
    description:
      'A dedicated management platform designed to help dental clinics organize patients, appointments, treatment records, and daily clinic operations.',
    features: [
      'Patient Management',
      'Appointment Scheduling',
      'Dental Treatment Records',
      'Patient History',
      'Billing & Reporting',
    ],
  },
];

export default function Solutions() {
  return (
    <section id="solutions" className="scroll-mt-16 border-t border-neutral-200 bg-neutral-50">
      <div className="container-site py-24 lg:py-32">
        <SectionHeading
          eyebrow="Solutions"
          title="Technology Built for Healthcare."
          description="Two focused platforms, one philosophy: organized, reliable operations for every healthcare institution."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {solutions.map((solution, i) => (
            <Reveal key={solution.id} delay={i * 120}>
              <article className="card group flex h-full flex-col p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(17,17,17,0.2)] lg:p-10">
                <div className="flex items-start justify-between">
                  <span className="text-sm font-semibold tracking-[0.2em] text-neutral-400">
                    {solution.id}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-900 text-white transition-transform duration-300 group-hover:scale-105">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold uppercase tracking-wide text-neutral-900">
                  {solution.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
                  {solution.description}
                </p>

                <ul className="mt-8 space-y-3 border-t border-neutral-200 pt-8">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-neutral-700">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white">
                        <Check className="h-3 w-3 text-neutral-900" aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
