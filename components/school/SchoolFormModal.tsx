'use client';

import { FormEvent, ReactNode, useState } from 'react';
import { School as SchoolIcon } from 'lucide-react';
import { createSchool, updateSchool, type School, type SchoolAddress, type SchoolPayload } from '@/lib/schoolService';
import { apiErrorMessage } from '@/lib/api';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { SelectField, TextField } from '@/components/ui/FormField';
import SchoolLocationSection from '@/components/school/SchoolLocationSection';
import MediaUrlField from '@/components/website-setting/MediaUrlField';

const EMPTY_ADDRESS: SchoolAddress = {
  buildingName: '',
  streetName: '',
  landmark: '',
  district: '',
  city: '',
  pin: '',
  stateName: '',
};

const AFFILIATION_BOARDS = ['CBSE', 'ICSE', 'STATE', 'IB', 'OTHER'];
const PHONE_RE = /^[6-9][0-9]{9}$/;
const URL_RE = /^https?:\/\//;

const EMPTY_FORM: SchoolPayload = {
  schoolName: '',
  schoolCode: '',
  registrationNumber: '',
  affiliationBoard: '',
  establishedYear: new Date().getFullYear(),
  email: '',
  phoneNumber: '',
  alternatePhone: '',
  website: '',
  logoUrl: '',
  principalName: '',
  totalStudents: 0,
  totalTeachers: 0,
  address: EMPTY_ADDRESS,
};

function toFormState(school: School | null): SchoolPayload {
  if (!school) return EMPTY_FORM;
  const { id: _id, created: _created, updated: _updated, active: _active, ...rest } = school;
  return { ...EMPTY_FORM, ...rest, address: { ...EMPTY_ADDRESS, ...rest.address } };
}

/** Same rules the backend applies (SchoolRequest), so the user sees every problem before saving. */
function validate(form: SchoolPayload): string {
  const name = form.schoolName.trim();
  if (name.length < 3) return 'School name must be at least 3 characters.';
  if (!/^[A-Z0-9_-]{3,20}$/.test(form.schoolCode ?? '')) {
    return 'School code must be 3-20 characters: capital letters, numbers, _ or - (e.g. DAV-ARRAH).';
  }
  if (!form.registrationNumber?.trim()) return 'Registration number is required.';
  if (!AFFILIATION_BOARDS.includes(form.affiliationBoard)) return 'Please select the affiliation board.';
  if (!form.establishedYear || form.establishedYear < 1800 || form.establishedYear > 2100) {
    return 'Please enter a valid established year.';
  }
  if ((form.principalName ?? '').trim().length < 3) return 'Principal name must be at least 3 characters.';
  if (!form.email?.trim()) return 'Email is required.';
  if (!PHONE_RE.test(form.phoneNumber ?? '')) return 'Phone number must be a 10 digit mobile number starting with 6-9.';
  if (form.alternatePhone && !PHONE_RE.test(form.alternatePhone)) {
    return 'Alternate phone must be a 10 digit mobile number starting with 6-9.';
  }
  if (form.website && !URL_RE.test(form.website)) return 'Website must start with http:// or https://';
  if (form.logoUrl && !URL_RE.test(form.logoUrl)) return 'Logo must be an http(s) URL — or use Upload.';
  return '';
}

/** Optional fields go as null when blank — the backend's format checks reject an empty string. */
function toPayload(form: SchoolPayload): SchoolPayload {
  const blankToNull = (value: string | null | undefined) => (value && value.trim() ? value.trim() : null) as string;
  return {
    ...form,
    schoolName: form.schoolName.trim(),
    alternatePhone: blankToNull(form.alternatePhone),
    website: blankToNull(form.website),
    logoUrl: blankToNull(form.logoUrl),
  };
}

export default function SchoolFormModal({
  school,
  onClose,
  onSaved,
}: {
  school: School | null;
  onClose: () => void;
  onSaved: (school: School) => void;
}) {
  const [form, setForm] = useState<SchoolPayload>(() => toFormState(school));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isEditing = !!school;
  const setField = (key: keyof Omit<SchoolPayload, 'address'>, value: string) => setForm((f) => ({ ...f, [key]: value }));
  const setNumberField = (key: keyof Omit<SchoolPayload, 'address'>, value: string) =>
    setForm((f) => ({ ...f, [key]: value === '' ? 0 : Number(value) }));
  const setAddressField = (key: keyof SchoolAddress, value: string) =>
    setForm((f) => ({ ...f, address: { ...f.address, [key]: value } }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const problem = validate(form);
    if (problem) {
      setError(problem);
      return;
    }

    setSaving(true);
    setError('');
    try {
      const saved = isEditing ? await updateSchool(school!.id, toPayload(form)) : await createSchool(toPayload(form));
      onSaved(saved);
    } catch (err) {
      setError(apiErrorMessage(err, `Failed to ${isEditing ? 'update' : 'create'} school.`));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      icon={SchoolIcon}
      title={isEditing ? `Edit "${school!.schoolName}"` : 'Add new school'}
      subtitle={isEditing ? 'Update this school.' : 'Register a new school.'}
      size="lg"
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="school-form" loading={saving}>
            {isEditing ? 'Save changes' : 'Create school'}
          </Button>
        </>
      }
    >
      <form id="school-form" onSubmit={handleSubmit}>
        <FieldGroup title="Basic information">
          <TextField label="School name" required value={form.schoolName} onChange={(e) => setField('schoolName', e.target.value)} />
          <TextField
            label="School code"
            required
            value={form.schoolCode ?? ''}
            onChange={(e) => setField('schoolCode', e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, ''))}
            placeholder="e.g. DAV-ARRAH"
            maxLength={20}
            disabled={isEditing}
            hint={isEditing ? "The school code can't be changed." : '3-20 characters: A-Z, 0-9, _ or -'}
          />
          <TextField
            label="Registration number"
            required
            value={form.registrationNumber ?? ''}
            onChange={(e) => setField('registrationNumber', e.target.value)}
          />
          <SelectField
            label="Affiliation board"
            required
            value={form.affiliationBoard ?? ''}
            onChange={(e) => setField('affiliationBoard', e.target.value)}
          >
            <option value="">Select board</option>
            {AFFILIATION_BOARDS.map((board) => (
              <option key={board} value={board}>
                {board}
              </option>
            ))}
          </SelectField>
          <TextField
            label="Established year"
            required
            type="number"
            value={String(form.establishedYear)}
            onChange={(e) => setNumberField('establishedYear', e.target.value)}
          />
          <TextField label="Principal name" required value={form.principalName ?? ''} onChange={(e) => setField('principalName', e.target.value)} />
        </FieldGroup>

        <FieldGroup title="Contact & web">
          <TextField label="Email" type="email" required value={form.email ?? ''} onChange={(e) => setField('email', e.target.value)} />
          <TextField label="Phone number" required maxLength={10} value={form.phoneNumber ?? ''} onChange={(e) => setField('phoneNumber', e.target.value)} />
          <TextField label="Alternate phone" maxLength={10} value={form.alternatePhone ?? ''} onChange={(e) => setField('alternatePhone', e.target.value)} />
          <TextField label="Website" value={form.website ?? ''} onChange={(e) => setField('website', e.target.value)} placeholder="https://" />
          <div className="sm:col-span-2">
            <MediaUrlField label="Logo" folder="school" value={form.logoUrl ?? ''} onChange={(url) => setField('logoUrl', url)} />
          </div>
        </FieldGroup>

        <FieldGroup title="Statistics">
          <TextField
            label="Total students"
            type="number"
            value={String(form.totalStudents)}
            onChange={(e) => setNumberField('totalStudents', e.target.value)}
          />
          <TextField
            label="Total teachers"
            type="number"
            value={String(form.totalTeachers)}
            onChange={(e) => setNumberField('totalTeachers', e.target.value)}
          />
        </FieldGroup>

        <FieldGroup title="Address" last={!isEditing}>
          <TextField
            label="Building name"
            value={form.address.buildingName}
            onChange={(e) => setAddressField('buildingName', e.target.value)}
          />
          <TextField label="Street name" value={form.address.streetName} onChange={(e) => setAddressField('streetName', e.target.value)} />
          <TextField label="Landmark" value={form.address.landmark} onChange={(e) => setAddressField('landmark', e.target.value)} />
          <TextField label="District" value={form.address.district} onChange={(e) => setAddressField('district', e.target.value)} />
          <TextField label="City" value={form.address.city} onChange={(e) => setAddressField('city', e.target.value)} />
          <TextField label="State" value={form.address.stateName} onChange={(e) => setAddressField('stateName', e.target.value)} />
          <TextField label="PIN code" value={form.address.pin} onChange={(e) => setAddressField('pin', e.target.value)} />
        </FieldGroup>

        {error && <div className="mt-4 animate-fade-in-up rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>}
      </form>

      {/* Coordinates are set through their own PUT /v1/school/{id}/cordinate call — kept
          outside the form above so it can save independently of "Save changes". */}
      {isEditing && (
        <div className="mt-5 border-t border-slate-100 pt-4">
          <SchoolLocationSection school={school!} />
        </div>
      )}
    </Modal>
  );
}

function FieldGroup({ title, last = false, children }: { title: string; last?: boolean; children: ReactNode }) {
  return (
    <div className={last ? '' : 'mb-5'}>
      <p className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">{title}</p>
      <div className="grid gap-3 sm:grid-cols-2">{children}</div>
    </div>
  );
}
