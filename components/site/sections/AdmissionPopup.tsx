'use client';

import { useEffect, useState } from 'react';
import { GraduationCap, X } from 'lucide-react';
import { DAV_ADMISSION_SESSION, DAV_LOGO_URL } from '@/lib/davDefaults';

const DISMISSED_KEY = 'dav.admissionPopupDismissed';

/** "Admissions open" notice shown once per browser session on the public home page. */
export default function AdmissionPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(DISMISSED_KEY)) return;
    const timer = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      sessionStorage.setItem(DISMISSED_KEY, '1');
      setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => {
    sessionStorage.setItem(DISMISSED_KEY, '1');
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-labelledby="admission-popup-title">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={close} />
      <div className="animate-fade-in-up relative w-full max-w-md rounded-2xl bg-white p-7 text-center shadow-premium-lg">
        <button
          type="button"
          onClick={close}
          className="absolute top-3 right-3 rounded-full p-1.5 text-ink/50 transition-colors hover:bg-black/5 hover:text-ink"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={DAV_LOGO_URL} alt="DAV School" className="mx-auto h-16 w-16 rounded-full object-contain" />

        <p className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
          <GraduationCap size={15} /> Admissions Open
        </p>
        <h2 id="admission-popup-title" className="mt-3 text-2xl font-bold text-heading">
          Session {DAV_ADMISSION_SESSION}
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/70">
          DAV is now accepting admissions for the academic session {DAV_ADMISSION_SESSION}.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href="#admission-info"
            onClick={close}
            className="rounded-md bg-button-bg px-6 py-2.5 text-sm font-bold text-button-text shadow-glow-button transition-all hover:-translate-y-0.5"
          >
            Apply for Admission
          </a>
          <button
            type="button"
            onClick={close}
            className="rounded-md border border-black/10 px-6 py-2.5 text-sm font-medium text-ink/70 transition-colors hover:bg-black/5"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
