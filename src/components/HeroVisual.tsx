import { Activity, Calendar, Users, FileText, ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const rows = [
  { icon: Activity, label: 'Patient Flow', detail: 'OPD · Ward · Emergency', status: 'Stable' },
  { icon: Calendar, label: 'Appointments', detail: 'Dr. A. Rahman — 09:30', status: 'Confirmed' },
  { icon: Users, label: 'Staff Roster', detail: 'Dental · 12 on shift', status: 'Active' },
  { icon: FileText, label: 'Records Synced', detail: '1,284 digital charts', status: 'Current' },
];

export default function HeroVisual() {
  return (
    <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-6 rounded-3xl border border-neutral-200 bg-neutral-50"
        />
        <div
          aria-hidden="true"
          className="absolute -right-4 -top-4 hidden h-24 w-24 rounded-2xl border border-neutral-200 bg-white sm:block"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-4 -left-4 hidden h-16 w-16 rounded-full border border-neutral-200 bg-white sm:block"
        />

        <div className="card relative overflow-hidden shadow-[0_24px_60px_-24px_rgba(17,17,17,0.25)]">
          <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-5 py-3.5">
            <span className="h-2.5 w-2.5 rounded-full border border-neutral-300 bg-white" />
            <span className="h-2.5 w-2.5 rounded-full border border-neutral-300 bg-white" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-900" />
            <span className="ml-3 text-xs font-medium tracking-wide text-neutral-500">
              Dentora Operations
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 p-5">
            {(['Today', 'Patients', 'Slots', 'Tasks'] as const).map((k, i) => (
              <div key={k} className="rounded-xl border border-neutral-200 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                    {k}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-900" style={{ opacity: 1 - i * 0.2 }} />
                </div>
                <p className="mt-2 text-2xl font-bold tracking-tight text-neutral-900">
                  {['248', '96%', '32', '07'][i]}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 px-5 pb-5">
            {rows.map((row, i) => (
              <div
                key={row.label}
                className="flex items-center gap-3 rounded-xl border border-neutral-100 bg-neutral-50/60 px-4 py-3 transition-colors hover:border-neutral-200 hover:bg-neutral-50"
                style={{ transitionDelay: `${i * 20}ms` }}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-900">
                  <row.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-neutral-900">{row.label}</p>
                  <p className="truncate text-xs text-neutral-500">{row.detail}</p>
                </div>
                <span className="shrink-0 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-600">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card absolute -bottom-6 -right-3 flex items-center gap-3 px-4 py-3 shadow-lg sm:-right-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs text-neutral-500">Workflow</p>
            <p className="text-sm font-semibold text-neutral-900">Fully connected</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
