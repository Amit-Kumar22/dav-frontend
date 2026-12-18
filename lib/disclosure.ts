'use client';

import { useEffect, useState } from 'react';
import { BACKEND_API_BASE_URL } from '@/lib/config';

/**
 * CBSE "Mandatory Public Disclosure" (Appendix-IX).
 *
 * The content is per school, so it does not live in this build: a school that
 * publishes one keeps `disclosure.json` and its PDFs in its own uploads folder
 * (`<uploads>/website/disclosure/`). Schools without that file get no header
 * button and the page says nothing is published.
 */
const FOLDER = `${BACKEND_API_BASE_URL}/uploads/website/disclosure`;

export interface DisclosureRow {
  label: string;
  value: string;
}

export interface DisclosureDocument {
  title: string;
  /** File name inside the disclosure folder, or a full URL. */
  file: string;
}

export interface DisclosureResult {
  year: string;
  registered: number;
  passed: number;
  percentage: number;
  remarks?: string;
}

export interface Disclosure {
  updatedOn?: string;
  /** Banner photo (file name or URL); defaults to the site's first hero slide. */
  heroImage?: string;
  /** The signed Appendix-IX form itself. */
  form?: DisclosureDocument;
  general: DisclosureRow[];
  documents: DisclosureDocument[];
  documentsNote?: string;
  academics: DisclosureDocument[];
  results: { className: string; rows: DisclosureResult[] }[];
  staff: DisclosureRow[];
  infrastructure: DisclosureRow[];
}

export const fileUrl = (file: string) => (/^https?:\/\//.test(file) ? file : `${FOLDER}/${encodeURIComponent(file)}`);

let pending: Promise<Disclosure | null> | null = null;

/** Loads the school's disclosure once per page load; null when the school has none. */
export function getDisclosure(): Promise<Disclosure | null> {
  if (!pending) {
    pending = fetch(`${FOLDER}/disclosure.json`, { cache: 'no-cache' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => (data && Array.isArray(data.general) ? (data as Disclosure) : null))
      .catch(() => null);
  }
  return pending;
}

/** `undefined` while loading, then the disclosure or null. */
export function useDisclosure(): Disclosure | null | undefined {
  const [disclosure, setDisclosure] = useState<Disclosure | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    getDisclosure().then((value) => live && setDisclosure(value));
    return () => {
      live = false;
    };
  }, []);
  return disclosure;
}

export const DISCLOSURE_PATH = '/mandatory-public-disclosure';
