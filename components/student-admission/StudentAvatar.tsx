'use client';

import { useState } from 'react';

const SIZES = {
  sm: 'h-9 w-9 text-xs',
  lg: 'h-14 w-14 text-lg',
} as const;

const initialsOf = (name?: string | null) =>
  (name ?? '')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || '?';

/** The student's photo, or their initials when there is no photo (or it fails to load). */
export default function StudentAvatar({
  name,
  photoUrl,
  size = 'sm',
}: {
  name?: string | null;
  photoUrl?: string | null;
  size?: keyof typeof SIZES;
}) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const showPhoto = Boolean(photoUrl) && failedUrl !== photoUrl;

  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-semibold text-white shadow-premium-sm ${SIZES[size]}`}
    >
      {showPhoto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photoUrl!}
          alt={name ? `${name} photo` : 'Student photo'}
          className="h-full w-full bg-white object-cover"
          loading="lazy"
          onError={() => setFailedUrl(photoUrl ?? null)}
        />
      ) : (
        initialsOf(name)
      )}
    </span>
  );
}
