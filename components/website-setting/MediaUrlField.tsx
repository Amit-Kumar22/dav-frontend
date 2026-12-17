'use client';

import { useRef, useState } from 'react';
import { ExternalLink, Loader2, Upload } from 'lucide-react';
import { apiErrorMessage } from '@/lib/api';
import { IMAGE_ACCEPT, MEDIA_ACCEPT, PDF_ACCEPT, uploadMedia } from '@/lib/fileUploadService';

interface MediaUrlFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  /** Sub-folder the upload is filed under on the server, e.g. "logo" or "gallery". */
  folder: string;
  required?: boolean;
  /** Also accept videos (gallery items can be either). */
  allowVideo?: boolean;
  /** Accept a PDF document instead of an image (brochure, diary, prospectus). */
  pdf?: boolean;
  hint?: string;
}

const MAX_BYTES = 100 * 1024 * 1024;
const isVideoUrl = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

/**
 * A URL field with an "Upload" button beside it: paste a link, or pick a file
 * from the computer — the file is uploaded and its URL fills the field. A
 * preview shows whatever the field currently points at.
 */
export default function MediaUrlField({ label, value, onChange, folder, required, allowVideo, pdf, hint }: MediaUrlFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [previewFailed, setPreviewFailed] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError('');
    if (file.size > MAX_BYTES) {
      setError('File is larger than 100 MB.');
      return;
    }
    setUploading(true);
    try {
      const url = await uploadMedia(file, folder);
      setPreviewFailed(false);
      onChange(url);
    } catch (err) {
      setError(apiErrorMessage(err, 'Upload failed. Please try again.'));
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const showPreview = Boolean(value.trim()) && !previewFailed;

  return (
    <div className="text-sm">
      <span className="mb-1.5 block font-medium text-slate-700">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </span>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          required={required}
          placeholder="Paste a URL or upload a file"
          onChange={(e) => {
            setPreviewFailed(false);
            onChange(e.target.value);
          }}
          className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-premium-sm transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-3 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-100 disabled:opacity-60"
        >
          {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
          {uploading ? 'Uploading…' : 'Upload'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={pdf ? PDF_ACCEPT : allowVideo ? MEDIA_ACCEPT : IMAGE_ACCEPT}
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
      <span className="mt-1 block text-xs text-slate-400">
        {hint ?? (pdf ? 'PDF' : allowVideo ? 'JPG, PNG, WEBP, GIF or MP4/WEBM/MOV video' : 'JPG, PNG, WEBP or GIF')} · up to 100 MB
      </span>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
      {showPreview && pdf && (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-brand-700 hover:underline"
        >
          <ExternalLink size={13} /> Open current file
        </a>
      )}
      {showPreview && !pdf && (
        <div className="mt-2">
          {allowVideo && isVideoUrl(value) ? (
            <video src={value} className="h-24 rounded-md border border-slate-200" muted controls />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={`${label} preview`}
              className="h-24 max-w-full rounded-md border border-slate-200 bg-slate-50 object-contain"
              onError={() => setPreviewFailed(true)}
            />
          )}
        </div>
      )}
    </div>
  );
}
