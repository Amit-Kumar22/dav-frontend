'use client';

import { useState } from 'react';
import { KeyRound, UserCircle } from 'lucide-react';
import { resetUserPassword, type StaffMember } from '@/lib/schoolService';
import { apiErrorMessage } from '@/lib/api';
import { getUserRole } from '@/lib/auth';
import CredentialsBox from '@/components/staff/CredentialsBox';
import { RoleBadge } from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

export default function StaffDetailModal({ staff, onClose }: { staff: StaffMember; onClose: () => void }) {
  const [resetting, setResetting] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');

  // Mirrors the backend rule: Super Admin passwords are owner-only; Admin/Principal need a Super Admin.
  const viewerRole = getUserRole();
  const canReset =
    staff.role !== 'SUPERADMIN' &&
    (viewerRole === 'SUPERADMIN' || (staff.role !== 'ADMIN' && staff.role !== 'PRINCIPAL'));

  const reset = async () => {
    if (!confirm(`Reset the password for ${staff.fullName}? Their current password will stop working.`)) return;
    setResetting(true);
    setError('');
    try {
      setNewPassword(await resetUserPassword(staff.id));
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not reset the password.'));
    } finally {
      setResetting(false);
    }
  };

  return (
    <Modal
      icon={UserCircle}
      title={staff.fullName}
      subtitle={staff.email}
      badge={<RoleBadge role={staff.role} />}
      size="sm"
      onClose={onClose}
      footer={
        <>
          {canReset && !newPassword && (
            <Button type="button" variant="secondary" icon={KeyRound} loading={resetting} onClick={reset}>
              Reset password
            </Button>
          )}
          <Button type="button" variant="secondary" onClick={onClose}>
            Close
          </Button>
        </>
      }
    >
      <DetailSection title="Contact">
        <DetailRow label="Email" value={staff.email} />
        <DetailRow label="Phone" value={staff.phone} />
      </DetailSection>
      {error && <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>}
      {newPassword && (
        <div className="mt-4">
          <CredentialsBox email={staff.email} password={newPassword} />
        </div>
      )}
    </Modal>
  );
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <p className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">{title}</p>
      <div className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2">{children}</div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="text-sm">
      <span className="block text-xs text-slate-400">{label}</span>
      <span className="block truncate font-medium text-slate-700">{value || '—'}</span>
    </div>
  );
}
