"use client";

import {
  ArrowRight,
  Atom,
  Baby,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  GraduationCap,
  Shirt,
} from "lucide-react";
import SectionHeading from "@/components/site/primitives/SectionHeading";
import type { SiteContentView } from "@/components/site/useSiteContent";

const PROGRAM_ICONS = [Baby, BookOpen, GraduationCap, Atom];

/**
 * Academics and admissions blocks, from Website Settings → Academics & Admissions.
 * Each block renders only when it has entries, so an unconfigured school simply
 * doesn't show them.
 */
export default function InfoSections({ site }: { site: SiteContentView }) {
  const { info, brochure, academicsCopy, admissionInfoCopy } = site;
  const programs = info.PROGRAM;
  const activities = info.ACTIVITY;
  const steps = info.ADMISSION_STEP;
  const documents = info.ADMISSION_DOCUMENT.map(
    (item) => item.title || item.description || "",
  ).filter(Boolean);
  const notes = info.ADMISSION_NOTE.map(
    (item) => item.title || item.description || "",
  ).filter(Boolean);
  const timings = info.TIMING;
  const uniform = info.UNIFORM;

  const showAcademics = programs.length > 0 || activities.length > 0;
  const showAdmissions =
    steps.length +
      documents.length +
      notes.length +
      timings.length +
      uniform.length >
      0 || Boolean(brochure);

  return (
    <>
      {showAcademics && (
        <section
          id="academics"
          className="mx-auto max-w-7xl px-4 py-14 sm:px-6"
        >
          <SectionHeading
            eyebrow={academicsCopy.eyebrow}
            title={academicsCopy.title}
            description={academicsCopy.description}
          />

          {programs.length > 0 && (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {programs.map((program, index) => {
                const Icon = PROGRAM_ICONS[index % PROGRAM_ICONS.length];
                return (
                  <div
                    key={program.id}
                    className="rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-premium-lg"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-heading">
                      {program.title}
                    </h3>
                    {program.subtitle && (
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {program.subtitle}
                      </p>
                    )}
                    {program.description && (
                      <p className="mt-2 text-sm leading-relaxed text-ink/70">
                        {program.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activities.length > 0 && (
            <>
              <h3 className="mt-12 text-center text-lg font-bold text-heading">
                Co-Scholastic Activities
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {activities.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-white p-5 shadow-premium-sm ring-1 ring-black/5"
                  >
                    <p className="font-semibold text-heading">{item.title}</p>
                    {item.description && (
                      <p className="mt-1 text-sm leading-relaxed text-ink/70">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {showAdmissions && (
        <section id="admission-info" className="bg-primary/5">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <SectionHeading
              eyebrow={admissionInfoCopy.eyebrow}
              title={admissionInfoCopy.title}
              description={admissionInfoCopy.description}
            />

            {steps.length > 0 && (
              <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step, index) => (
                  <li
                    key={step.id}
                    className="rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5"
                  >
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      Step {index + 1}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-heading">
                      {step.title}
                    </h3>
                    {step.description && (
                      <p className="mt-2 text-sm leading-relaxed text-ink/70">
                        {step.description}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            )}

            {(documents.length > 0 || notes.length > 0) && (
              <div
                className={`mt-8 grid gap-5 ${documents.length > 0 && notes.length > 0 ? "lg:grid-cols-2" : ""}`}
              >
                {documents.length > 0 && (
                  <InfoList
                    title="Documents Required at Admission"
                    items={documents}
                  />
                )}
                {notes.length > 0 && (
                  <InfoList title="Important Notes" items={notes} />
                )}
              </div>
            )}

            {(timings.length > 0 || uniform.length > 0) && (
              <div className="mt-5 grid gap-5 lg:grid-cols-3">
                {timings.length > 0 && (
                  <div
                    className={`rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5 ${uniform.length > 0 ? "" : "lg:col-span-3"}`}
                  >
                    <h3 className="flex items-center gap-2 font-bold text-heading">
                      <Clock size={18} className="text-primary" /> School
                      Timings
                    </h3>
                    <div className="mt-4 space-y-3">
                      {timings.map((timing) => (
                        <div key={timing.id}>
                          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                            {timing.title}
                          </p>
                          <p className="text-sm text-ink/80">
                            {timing.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {uniform.length > 0 && (
                  <div
                    className={`rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5 ${timings.length > 0 ? "lg:col-span-2" : "lg:col-span-3"}`}
                  >
                    <h3 className="flex items-center gap-2 font-bold text-heading">
                      <Shirt size={18} className="text-primary" /> School
                      Uniform
                    </h3>
                    <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                      {uniform.map((item) => (
                        <div key={item.id}>
                          <dt className="text-xs font-semibold uppercase tracking-wide text-primary">
                            {item.title}
                          </dt>
                          <dd className="text-sm leading-relaxed text-ink/80">
                            {item.description}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            )}

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <p className="font-semibold text-heading">Ready to apply?</p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md bg-button-bg px-6 py-3 text-sm font-bold uppercase tracking-wide text-button-text shadow-glow-button transition-all hover:-translate-y-0.5 hover:shadow-glow-button-lg"
              >
                Start Application <ArrowRight size={16} />
              </a>
              {brochure && (
                <a
                  href={brochure.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 rounded-md border border-primary/30 bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-primary transition-all hover:-translate-y-0.5"
                >
                  <Download size={16} /> Download Brochure
                </a>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-premium-sm ring-1 ring-black/5">
      <h3 className="font-bold text-heading">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80"
          >
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
