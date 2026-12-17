'use client';

import { useState } from 'react';
import { Check, Copy, KeyRound } from 'lucide-react';

/** Shows a login + one-time password with a copy button. The password is never shown again. */
export default function CredentialsBox({ email, password }: { email?: string; password: string }) {
  const [copied, setCopied] = useState(false);
  const text = email ? `Email: ${email}\nPassword: ${password}` : password;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the text is still selectable */
    }
  };

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-left">
      <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
        <KeyRound size={13} /> Login details — copy now, the password won&apos;t be shown again
      </p>
      <div className="mt-2 space-y-1 font-mono text-sm text-slate-800 select-all">
        {email && <p>Email: {email}</p>}
        <p>Password: {password}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-amber-800 hover:bg-amber-100"
      >
        {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
      </button>
      <p className="mt-2 text-xs text-amber-700">They can change it after signing in, from Profile → Change password.</p>
    </div>
  );
}
