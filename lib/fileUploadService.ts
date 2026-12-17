import { api } from './api';
import { API_ENDPOINTS } from './config';

// ─── File upload service ─────────────────────────────────────────────────────
// Uploads one image/video/PDF and returns the public URL the backend stored it at.
// The caller saves that URL in its own record (logo, hero slide, gallery…).

export const IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp,image/gif';
export const MEDIA_ACCEPT = `${IMAGE_ACCEPT},video/mp4,video/webm,video/quicktime`;
export const PDF_ACCEPT = 'application/pdf';

export const uploadMedia = async (file: File, folder: string): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);
  // Content-Type cleared so the browser sets the multipart boundary — see
  // bulkImportStudents in studentService.ts for why.
  const response = await api.post<{ result?: { url?: string } }>(API_ENDPOINTS.FILE_UPLOAD, formData, {
    headers: { 'Content-Type': undefined },
  });
  const url = response.data?.result?.url;
  if (!url) throw new Error('Upload finished but no file URL was returned.');
  return url;
};
