'use client';

import { ArrowRight, Atom, Baby, BookOpen, CheckCircle2, Clock, Download, GraduationCap, Shirt } from 'lucide-react';
import SectionHeading from '@/components/site/primitives/SectionHeading';
import {
  DAV_ADMISSION_DOCUMENTS,
  DAV_ADMISSION_NOTES,
  DAV_ADMISSION_STEPS,
  DAV_CO_SCHOLASTIC,
  DAV_DIARY_URL,
  DAV_PROGRAMS,
  DAV_SCHOOL_TIMINGS,
  DAV_UNIFORM,
} from '@/lib/davDefaults';

const PROGRAM_ICONS = [Baby, BookOpen, GraduationCap, Atom];

/** DAV's fixed academics and admissions information — static content with no CMS counterpart. */
export default function DavInfoSections() {
  return (
    <>
      <section id="academics" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <SectionHeading
          eyebrow="Academics"
          title="Our Programs"
          description="From the first steps of learning to senior secondary, every stage is built on values and academic rigour."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DAV_PROGRAMS.map((program, index) => {
            const Icon = PROGRAM_ICONS[index % PROGRAM_ICONS.length];
            return (
              <div
                key={program.title}
                className="rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-premium-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 text-base font-bold text-heading">{program.title}</h3>
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">{program.grades}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{program.description}</p>
              </div>
            );
          })}
        </div>

        <h3 className="mt-12 text-center text-lg font-bold text-heading">Co-Scholastic Activities</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {DAV_CO_SCHOLASTIC.map((item) => (
            <div key={item.title} className="rounded-xl bg-white p-5 shadow-premium-sm ring-1 ring-black/5">
              <p className="font-semibold text-heading">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="admission-info" className="bg-primary/5">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <SectionHeading
            eyebrow="Admissions"
            title="Begin Your DAV Journey"
            description="Admissions are open for the new academic session."
          />

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DAV_ADMISSION_STEPS.map((step, index) => (
              <li key={step.title} className="rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Step {index + 1}</span>
                <h3 className="mt-2 text-base font-bold text-heading">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <InfoList title="Documents Required at Admission" items={DAV_ADMISSION_DOCUMENTS} />
            <InfoList title="Important Notes" items={DAV_ADMISSION_NOTES} />
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5">
              <h3 className="flex items-center gap-2 font-bold text-heading">
                <Clock size={18} className="text-primary" /> School Timings
              </h3>
              <div className="mt-4 space-y-3">
                {DAV_SCHOOL_TIMINGS.map((timing) => (
                  <div key={timing.label}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">{timing.label}</p>
                    <p className="text-sm text-ink/80">{timing.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5 lg:col-span-2">
              <h3 className="flex items-center gap-2 font-bold text-heading">
                <Shirt size={18} className="text-primary" /> School Uniform
              </h3>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {DAV_UNIFORM.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-primary">{item.label}</dt>
                    <dd className="text-sm leading-relaxed text-ink/80">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <p className="font-semibold text-heading">Ready to apply?</p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-button-bg px-6 py-3 text-sm font-bold uppercase tracking-wide text-button-text shadow-glow-button transition-all hover:-translate-y-0.5 hover:shadow-glow-button-lg"
            >
              Start Application <ArrowRight size={16} />
            </a>
            <a
              href={DAV_DIARY_URL}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 rounded-md border border-primary/30 bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-primary transition-all hover:-translate-y-0.5"
            >
              <Download size={16} /> Download Brochure
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5">
      <h3 className="font-bold text-heading">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
