'use client';

import { FormEvent, useEffect, useState, type ReactNode } from 'react';
import { CheckCircle2, Settings2 } from 'lucide-react';
import {
  createWebsiteSetting,
  getWebsiteSettings,
  updateWebsiteSetting,
  type WebsiteSetting,
  type WebsiteSettingPayload,
} from '@/lib/websiteSettingService';
import { apiErrorMessage } from '@/lib/api';
import Button from '@/components/ui/Button';
import { CheckboxField, TextareaField, TextField } from '@/components/ui/FormField';
import MediaUrlField from './MediaUrlField';
import { ErrorBanner } from './shared';

interface GeneralForm {
  schoolName: string;
  tagline: string;
  establishedYear: string;
  board: string;
  aboutText: string;
  brochureUrl: string;
  brochureLabel: string;
  academicsTitle: string;
  academicsDescription: string;
  admissionTitle: string;
  admissionDescription: string;
  admissionSession: string;
  admissionPopupEnabled: boolean;
  admissionPopupMessage: string;
}

const text = (value: string | number | null | undefined) => (value === null || value === undefined ? '' : String(value));

function toForm(setting: WebsiteSetting | null): GeneralForm {
  return {
    schoolName: text(setting?.schoolName),
    tagline: text(setting?.tagline),
    establishedYear: setting?.establishedYear ? String(setting.establishedYear) : '',
    board: text(setting?.board),
    aboutText: text(setting?.aboutText),
    brochureUrl: text(setting?.brochureUrl),
    brochureLabel: text(setting?.brochureLabel),
    academicsTitle: text(setting?.academicsTitle),
    academicsDescription: text(setting?.academicsDescription),
    admissionTitle: text(setting?.admissionTitle),
    admissionDescription: text(setting?.admissionDescription),
    admissionSession: text(setting?.admissionSession),
    admissionPopupEnabled: setting?.admissionPopupEnabled === true,
    admissionPopupMessage: text(setting?.admissionPopupMessage),
  };
}

/**
 * Website Settings → General. The site's single settings record: name and
 * tagline plus every optional piece of site copy. Blank fields are simply not
 * shown on the website.
 */
export default function WebsiteGeneralTab() {
  const [setting, setSetting] = useState<WebsiteSetting | null>(null);
  const [form, setForm] = useState<GeneralForm>(() => toForm(null));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getWebsiteSettings()
      .then((page) => {
        const first = page.content[0] ?? null;
        setSetting(first);
        setForm(toForm(first));
      })
      .catch((err) => setError(apiErrorMessage(err, 'Could not load the website settings.')))
      .finally(() => setLoading(false));
  }, []);

  const set = <K extends keyof GeneralForm>(key: K, value: GeneralForm[K]) => {
    setSaved(false);
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.schoolName.trim()) {
      setError('School name is required.');
      return;
    }
    const year = form.establishedYear.trim();
    if (year && !/^\d{4}$/.test(year)) {
      setError('Established year must be a 4-digit year, or left blank.');
      return;
    }
    setSaving(true);
    setError('');
    // Blank strings are sent on purpose: the backend treats them as "clear this field".
    const payload: WebsiteSettingPayload = {
      ...form,
      schoolName: form.schoolName.trim(),
      establishedYear: year ? Number(year) : undefined,
      active: true,
    };
    try {
      if (setting) {
        await updateWebsiteSetting(setting.id, payload);
      } else {
        await createWebsiteSetting(payload);
      }
      const fresh = (await getWebsiteSettings()).content[0] ?? null;
      setSetting(fresh);
      setForm(toForm(fresh));
      setSaved(true);
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not save the website settings.'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="py-8 text-center text-sm text-slate-500">Loading settings…</p>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
          <Settings2 size={15} />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">General</h2>
          <p className="text-xs text-slate-500">
            School name and the site&apos;s text. Only the school name is required; anything left blank is hidden on the website.
          </p>
        </div>
      </div>

      <ErrorBanner message={error} />

      <Group title="School" description="Shown in the header, footer and browser tab.">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <TextField label="School name" required value={form.schoolName} onChange={(e) => set('schoolName', e.target.value)} />
          <TextField label="Tagline" value={form.tagline} onChange={(e) => set('tagline', e.target.value)} placeholder="e.g. Discipline & Excellence" />
          <TextField
            label="Established year"
            inputMode="numeric"
            maxLength={4}
            value={form.establishedYear}
            onChange={(e) => set('establishedYear', e.target.value.replace(/\D/g, ''))}
            placeholder="e.g. 2009"
          />
          <TextField label="Board" value={form.board} onChange={(e) => set('board', e.target.value)} placeholder="e.g. CBSE" />
        </div>
        <TextareaField
          label="About the school"
          hint="Used in the About section and the footer."
          rows={3}
          value={form.aboutText}
          onChange={(e) => set('aboutText', e.target.value)}
        />
      </Group>

      <Group title="Brochure / Diary" description="A PDF visitors can download from the header, footer and admissions section.">
        <div className="grid gap-3.5 sm:grid-cols-[1fr_14rem]">
          <MediaUrlField label="PDF file" pdf folder="brochure" value={form.brochureUrl} onChange={(url) => set('brochureUrl', url)} />
          <TextField
            label="Button label"
            value={form.brochureLabel}
            onChange={(e) => set('brochureLabel', e.target.value)}
            placeholder="Diary"
          />
        </div>
      </Group>

      <Group title="Academics section" description="Heading above the Programs and Activities lists (Academics & Admissions tab).">
        <TextField label="Title" value={form.academicsTitle} onChange={(e) => set('academicsTitle', e.target.value)} placeholder="Our Programs" />
        <TextareaField label="Description" rows={2} value={form.academicsDescription} onChange={(e) => set('academicsDescription', e.target.value)} />
      </Group>

      <Group title="Admissions" description="Heading of the admissions section and the home-page admission popup.">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <TextField label="Section title" value={form.admissionTitle} onChange={(e) => set('admissionTitle', e.target.value)} placeholder="Begin Your Journey" />
          <TextField label="Admission session" value={form.admissionSession} onChange={(e) => set('admissionSession', e.target.value)} placeholder="e.g. 2026–2027" />
        </div>
        <TextareaField label="Section description" rows={2} value={form.admissionDescription} onChange={(e) => set('admissionDescription', e.target.value)} />
        <CheckboxField
          label="Show the “Admissions Open” popup on the home page"
          checked={form.admissionPopupEnabled}
          onChange={(e) => set('admissionPopupEnabled', e.target.checked)}
        />
        {form.admissionPopupEnabled && (
          <TextareaField
            label="Popup message"
            hint="Leave blank for a standard message with the school name and session."
            rows={2}
            value={form.admissionPopupMessage}
            onChange={(e) => set('admissionPopupMessage', e.target.value)}
          />
        )}
      </Group>

      <div className="flex items-center justify-end gap-3">
        {saved && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <CheckCircle2 size={14} /> Saved
          </span>
        )}
        <Button type="submit" loading={saving}>
          Save settings
        </Button>
      </div>
    </form>
  );
}

function Group({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="space-y-3.5 rounded-xl border border-slate-200 p-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      {children}
    </section>
  );
}
