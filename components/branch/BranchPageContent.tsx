'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Building2, GraduationCap, MapPin, MapPinOff, Pencil, Plus, Trash2, Users } from 'lucide-react';
import { deleteBranch, getBranches, type Branch } from '@/lib/branchService';
import { getAllTeacherStaff, getSchools, type School, type TeacherStaffMember } from '@/lib/schoolService';
import { getClasses, type SchoolClass } from '@/lib/classService';
import { apiErrorMessage } from '@/lib/api';
import SetPageTitle from '@/components/dashboard/SetPageTitle';
import PageHeader from '@/components/ui/PageHeader';
import Button, { IconButton } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import BranchFormModal from './BranchFormModal';

const BranchesMap = dynamic(() => import('./BranchesMap'), { ssr: false });

const hasLocation = (b: { latitude?: number | null; longitude?: number | null }) => b.latitude != null && b.longitude != null;

/** Branches and the teachers/classes mapped to each — decides where each person's attendance can be marked. */
export default function BranchPageContent() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [teachers, setTeachers] = useState<TeacherStaffMember[]>([]);
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  const [school, setSchool] = useState<School | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<Branch | 'new' | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    Promise.all([getBranches(), getAllTeacherStaff(), getClasses(), getSchools()])
      .then(([branchList, teacherPage, classPage, schoolPage]) => {
        setBranches(branchList);
        setTeachers(teacherPage.content);
        setClasses(classPage.content);
        setSchool(schoolPage.content[0] ?? null);
      })
      .catch((err) => setError(apiErrorMessage(err, 'Could not load branches.')))
      .finally(() => setLoading(false));
  }, []);

  const handleSaved = async () => {
    setEditing(null);
    try {
      setBranches(await getBranches());
      setError('');
    } catch (err) {
      setError(apiErrorMessage(err, 'Saved, but the list could not be refreshed.'));
    }
  };

  const handleDelete = async (branch: Branch) => {
    if (!confirm(`Delete "${branch.name}"? Its teachers and classes will no longer be mapped to it. Past attendance is kept.`)) return;
    setDeletingId(branch.id);
    setError('');
    try {
      await deleteBranch(branch.id);
      setBranches((list) => list.filter((b) => b.id !== branch.id));
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not delete the branch.'));
    } finally {
      setDeletingId(null);
    }
  };

  const activeBranches = branches.filter((b) => b.active);
  const mappedTeachers = new Set(activeBranches.flatMap((b) => b.teachers.map((t) => t.userId)));
  const mappedClasses = new Set(activeBranches.flatMap((b) => b.classes.map((c) => c.id)));
  const unmappedTeachers = teachers.filter((t) => !mappedTeachers.has(t.teacherUser.id)).map((t) => t.teacherUser.fullName);
  const unmappedClasses = classes.filter((c) => !mappedClasses.has(c.id)).map((c) => c.className);
  const mainHasLocation = !!school && hasLocation(school);

  return (
    <div className="space-y-4">
      <SetPageTitle title="Branches" />
      <PageHeader
        icon={Building2}
        title="Branches"
        description="Set where attendance can be marked, and who belongs to which branch"
        actions={
          <Button icon={Plus} disabled={loading} onClick={() => setEditing('new')}>
            Add branch
          </Button>
        }
      />

      {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}

      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton h-40 rounded-xl" />
          ))}
        </div>
      ) : (
        <>
          {(unmappedTeachers.length > 0 || unmappedClasses.length > 0) && (
            <div className={`rounded-lg border px-3 py-2.5 text-sm ${mainHasLocation ? 'border-slate-200 bg-slate-50 text-slate-600' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
              <p className="font-medium">
                {mainHasLocation
                  ? 'Not mapped to any active branch — these use the main school location:'
                  : 'Not mapped to any active branch, and the main school location is not set — check-in will not work for:'}
              </p>
              {unmappedTeachers.length > 0 && <p className="mt-1 text-xs break-words">Teachers: {unmappedTeachers.join(', ')}</p>}
              {unmappedClasses.length > 0 && <p className="mt-1 text-xs break-words">Classes: {unmappedClasses.join(', ')}</p>}
            </div>
          )}

          {branches.some(hasLocation) && (
            <div className="card-premium overflow-hidden">
              <BranchesMap branches={branches} />
            </div>
          )}

          {branches.length === 0 ? (
            <div className="card-premium flex flex-col items-center gap-2 px-4 py-14 text-center">
              <Building2 size={24} className="text-brand-600" />
              <p className="text-sm font-semibold text-slate-900">No branches yet</p>
              <p className="max-w-md text-xs text-slate-500">
                With one campus you don&apos;t need any. With more, add the main campus first, then the others, and choose the teachers and classes of each.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {branches.map((branch) => (
                <div key={branch.id} className="card-premium flex flex-col gap-2.5 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="min-w-0 text-sm font-semibold break-words text-slate-900">{branch.name}</p>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <IconButton icon={Pencil} label={`Edit ${branch.name}`} variant="primary" size="sm" onClick={() => setEditing(branch)} />
                      <IconButton icon={Trash2} label={`Delete ${branch.name}`} variant="danger" size="sm" loading={deletingId === branch.id} onClick={() => handleDelete(branch)} />
                    </div>
                  </div>
                  {branch.address && <p className="line-clamp-2 text-xs text-slate-500">{branch.address}</p>}
                  {hasLocation(branch) ? (
                    <p className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin size={13} className="text-emerald-600" /> Check-in within {branch.allowedRadiusMeters} m
                    </p>
                  ) : (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                      <MapPinOff size={13} /> Location not set — check-in won&apos;t work here
                    </p>
                  )}
                  <p className="flex items-start gap-1.5 text-xs text-slate-600">
                    <Users size={13} className="mt-0.5 shrink-0 text-slate-400" />
                    <span className="min-w-0 break-words">{branch.teachers.map((t) => t.fullName).join(', ') || 'No teachers'}</span>
                  </p>
                  <p className="flex items-start gap-1.5 text-xs text-slate-600">
                    <GraduationCap size={13} className="mt-0.5 shrink-0 text-slate-400" />
                    <span className="min-w-0 break-words">{branch.classes.map((c) => c.className).join(', ') || 'No classes'}</span>
                  </p>
                  <div className="mt-auto pt-1">
                    <StatusBadge active={branch.active} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {editing && (
        <BranchFormModal
          branch={editing === 'new' ? null : editing}
          defaults={
            branches.length === 0
              ? { name: 'Main Campus', latitude: school?.latitude, longitude: school?.longitude, allowedRadiusMeters: school?.allowedRadiusMeters }
              : undefined
          }
          teachers={teachers}
          classes={classes}
          onClose={() => setEditing(null)}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
