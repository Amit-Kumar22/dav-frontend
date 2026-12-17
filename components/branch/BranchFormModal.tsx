'use client';

import { FormEvent, useState } from 'react';
import dynamic from 'next/dynamic';
import { Building2, Crosshair, MapPinned, Save } from 'lucide-react';
import { saveBranch, type Branch, type BranchPayload } from '@/lib/branchService';
import type { TeacherStaffMember } from '@/lib/schoolService';
import type { SchoolClass } from '@/lib/classService';
import { getCurrentPosition, reverseGeocode } from '@/lib/geo';
import { apiErrorMessage } from '@/lib/api';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { CheckboxField, TextareaField, TextField } from '@/components/ui/FormField';
import ChecklistField from './ChecklistField';

const SchoolLocationMap = dynamic(() => import('@/components/school/SchoolLocationMap'), { ssr: false });
const SchoolLocationPicker = dynamic(() => import('@/components/school/SchoolLocationPicker'), { ssr: false });

interface BranchFormModalProps {
  /** Null when adding. */
  branch: Branch | null;
  /** Starting values for a new branch, e.g. the main school's location for the first one. */
  defaults?: Partial<Pick<Branch, 'name' | 'latitude' | 'longitude' | 'allowedRadiusMeters'>>;
  teachers: TeacherStaffMember[];
  classes: SchoolClass[];
  onClose: () => void;
  onSaved: () => void;
}

const toText = (value: number | null | undefined) => (value == null ? '' : String(value));

/** Add/edit a branch: name, attendance location, and the teachers and classes mapped to it. */
export default function BranchFormModal({ branch, defaults, teachers, classes, onClose, onSaved }: BranchFormModalProps) {
  const initial = branch ?? defaults;
  const [name, setName] = useState(initial?.name ?? '');
  const [address, setAddress] = useState(branch?.address ?? '');
  const [lat, setLat] = useState(toText(initial?.latitude));
  const [lng, setLng] = useState(toText(initial?.longitude));
  const [radius, setRadius] = useState(toText(initial?.allowedRadiusMeters ?? 200));
  const [active, setActive] = useState(branch?.active ?? true);
  const [teacherIds, setTeacherIds] = useState(() => new Set(branch?.teachers.map((t) => t.userId)));
  const [classIds, setClassIds] = useState(() => new Set(branch?.classes.map((c) => c.id)));
  const [pickerOpen, setPickerOpen] = useState(false);
  const [locating, setLocating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const latitude = lat.trim() === '' ? null : Number(lat);
  const longitude = lng.trim() === '' ? null : Number(lng);
  const hasPosition = latitude !== null && longitude !== null && Number.isFinite(latitude) && Number.isFinite(longitude);

  const handleUseMyLocation = async () => {
    setLocating(true);
    setError('');
    try {
      const coords = await getCurrentPosition();
      setLat(String(coords.latitude));
      setLng(String(coords.longitude));
      const resolved = await reverseGeocode(coords.latitude, coords.longitude).catch(() => '');
      if (resolved) setAddress(resolved.slice(0, 500));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not fetch your current location.');
    } finally {
      setLocating(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!hasPosition && (latitude !== null || longitude !== null)) {
      setError('Enter a valid latitude and longitude, or leave both empty.');
      return;
    }
    const payload: BranchPayload = {
      name: name.trim(),
      address: address.trim(),
      latitude,
      longitude,
      allowedRadiusMeters: radius.trim() === '' ? null : Number(radius),
      active,
      teacherUserIds: [...teacherIds],
      classIds: [...classIds],
    };
    setSaving(true);
    setError('');
    try {
      await saveBranch(branch?.id ?? null, payload);
      onSaved();
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not save the branch.'));
      setSaving(false);
    }
  };

  return (
    <>
      <Modal
        icon={Building2}
        title={branch ? `Edit "${branch.name}"` : 'Add branch'}
        size="lg"
        onClose={onClose}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" form="branch-form" icon={Save} loading={saving}>
              Save branch
            </Button>
          </>
        }
      >
        <form id="branch-form" onSubmit={handleSubmit} className="space-y-4">
          <TextField label="Branch name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. City Branch" />

          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <Button type="button" variant="secondary" size="sm" icon={MapPinned} onClick={() => setPickerOpen(true)}>
                Pick on map
              </Button>
              <Button type="button" variant="secondary" size="sm" icon={Crosshair} loading={locating} onClick={handleUseMyLocation}>
                Use my current location
              </Button>
            </div>
            {hasPosition && (
              <div className="relative z-0 mb-3 overflow-hidden rounded-lg border border-slate-100">
                <SchoolLocationMap latitude={latitude} longitude={longitude} radiusMeters={Number(radius) || undefined} className="h-44 w-full" />
              </div>
            )}
            <div className="grid gap-3 sm:grid-cols-3">
              <TextField label="Latitude" inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)} placeholder="e.g. 25.633321" />
              <TextField label="Longitude" inputMode="decimal" value={lng} onChange={(e) => setLng(e.target.value)} placeholder="e.g. 85.091955" />
              <TextField label="Allowed radius (meters)" type="number" min={1} value={radius} onChange={(e) => setRadius(e.target.value)} />
            </div>
          </div>

          <TextareaField label="Address" rows={2} maxLength={500} value={address} onChange={(e) => setAddress(e.target.value)} />

          <div className="grid gap-4 sm:grid-cols-2">
            <ChecklistField
              label="Teachers"
              hint="A teacher can be in more than one branch and check in at any of them."
              emptyText="No teachers added yet."
              options={teachers.map((t) => ({ id: t.teacherUser.id, label: t.teacherUser.fullName }))}
              selected={teacherIds}
              onChange={setTeacherIds}
            />
            <ChecklistField
              label="Classes"
              hint="Students get their branch from their class."
              emptyText="No classes added yet."
              options={classes.map((c) => ({ id: c.id, label: c.className }))}
              selected={classIds}
              onChange={setClassIds}
            />
          </div>

          <CheckboxField
            label="Active"
            hint="Check-in is not possible at an inactive branch."
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
          />

          {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>}
        </form>
      </Modal>

      {pickerOpen && (
        <SchoolLocationPicker
          initialLatitude={hasPosition ? latitude : undefined}
          initialLongitude={hasPosition ? longitude : undefined}
          onCancel={() => setPickerOpen(false)}
          onConfirm={(pickedLat, pickedLng, pickedAddress) => {
            setLat(String(pickedLat));
            setLng(String(pickedLng));
            setAddress(pickedAddress.slice(0, 500));
            setPickerOpen(false);
          }}
        />
      )}
    </>
  );
}
