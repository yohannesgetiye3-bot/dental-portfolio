import Reveal from '@/components/Reveal';
import HeroVisual from '@/components/HeroVisual';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black_55%,transparent_100%)]"
      />

      <div className="container-site relative grid items-center gap-16 py-20 lg:grid-cols-2 lg:gap-12 lg:py-28">
        <Reveal>
          <p className="eyebrow">Healthcare Technology</p>
          <h1 className="heading-xl mt-5 text-5xl sm:text-6xl lg:text-7xl">
            Better Systems.
            <br />
            <span className="text-neutral-400">Better Healthcare.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-600">
            We build intelligent digital systems that simplify hospital and dental clinic
            operations, helping healthcare professionals focus on what matters most: their
            patients.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#solutions" className="btn-dark group">
              Explore Our Solutions
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
            <a href="#contact" className="btn-light">
              Contact Us
            </a>
          </div>

          <dl className="mt-14 grid max-w-md grid-cols-3 divide-x divide-neutral-200 border-t border-neutral-200 pt-8">
            {(
              [
                ['Two', 'Core platforms'],
                ['One', 'Connected system'],
                ['24/7', 'Operational reliability'],
              ] as const
            ).map(([value, label]) => (
              <div key={label} className="px-4 first:pl-0 last:pr-0">
                <dt className="text-2xl font-bold tracking-tight text-neutral-900">{value}</dt>
                <dd className="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-500">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <HeroVisual />
      </div>
    </section>
  );
}
