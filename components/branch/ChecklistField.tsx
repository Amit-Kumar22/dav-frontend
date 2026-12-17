'use client';

import { useState } from 'react';

interface ChecklistFieldProps {
  label: string;
  hint: string;
  emptyText: string;
  options: { id: number; label: string }[];
  selected: Set<number>;
  onChange: (selected: Set<number>) => void;
}

/** Searchable multi-select list with a select-all shortcut. */
export default function ChecklistField({ label, hint, emptyText, options, selected, onChange }: ChecklistFieldProps) {
  const [query, setQuery] = useState('');
  const visible = options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const allSelected = visible.length > 0 && visible.every((o) => selected.has(o.id));

  const toggle = (ids: number[], on: boolean) => {
    const next = new Set(selected);
    ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
    onChange(next);
  };

  return (
    <fieldset className="min-w-0 text-sm">
      <legend className="mb-1.5 font-medium text-slate-700">
        {label} <span className="font-normal text-slate-400">({selected.size} selected)</span>
      </legend>
      <div className="rounded-lg border border-slate-200 shadow-premium-sm">
        {options.length === 0 ? (
          <p className="px-3 py-4 text-center text-xs text-slate-400">{emptyText}</p>
        ) : (
          <>
            <div className="flex items-center gap-2 border-b border-slate-100 p-2">
              <input
                type="search"
                aria-label={`Search ${label.toLowerCase()}`}
                placeholder="Search…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-8 min-w-0 flex-1 rounded-md border border-slate-200 px-2 text-xs focus:border-brand-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => toggle(visible.map((o) => o.id), !allSelected)}
                className="shrink-0 text-xs font-medium text-brand-700 hover:underline"
              >
                {allSelected ? 'Clear all' : 'Select all'}
              </button>
            </div>
            <div className="scrollbar-thin max-h-40 overflow-y-auto p-1">
              {visible.map((option) => (
                <label key={option.id} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={selected.has(option.id)}
                    onChange={(e) => toggle([option.id], e.target.checked)}
                    className="h-4 w-4 shrink-0 rounded border-slate-300 text-brand-600"
                  />
                  <span className="min-w-0 break-words text-slate-700">{option.label}</span>
                </label>
              ))}
              {visible.length === 0 && <p className="px-2 py-3 text-center text-xs text-slate-400">No match.</p>}
            </div>
          </>
        )}
      </div>
      <p className="mt-1 text-xs text-slate-400">{hint}</p>
    </fieldset>
  );
}
