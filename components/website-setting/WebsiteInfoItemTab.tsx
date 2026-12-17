'use client';

import { FormEvent, useState } from 'react';
import { BookOpenCheck, Pencil, Trash2 } from 'lucide-react';
import {
  createWebsiteInfoItem,
  deleteWebsiteInfoItem,
  getWebsiteInfoItems,
  updateWebsiteInfoItem,
  type WebsiteInfoCategory,
  type WebsiteInfoItem,
  type WebsiteInfoItemPayload,
} from '@/lib/websiteSettingService';
import { apiErrorMessage } from '@/lib/api';
import DataTable, { type DataTableColumn } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/Badge';
import Button, { IconButton } from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { CheckboxField, TextareaField, TextField } from '@/components/ui/FormField';
import { EntityToolbar, ErrorBanner, truncate, useEntityList } from './shared';

/** How each list is labelled in the admin and which fields it uses on the site. */
interface CategoryConfig {
  label: string;
  singular: string;
  description: string;
  titleLabel: string;
  subtitleLabel?: string;
  descriptionLabel?: string;
}

const CATEGORIES: Record<WebsiteInfoCategory, CategoryConfig> = {
  PROGRAM: {
    label: 'Programs',
    singular: 'program',
    description: 'Academic program cards, e.g. Pre-Primary, Primary, Secondary.',
    titleLabel: 'Program name',
    subtitleLabel: 'Classes / grades',
    descriptionLabel: 'Description',
  },
  ACTIVITY: {
    label: 'Activities',
    singular: 'activity',
    description: 'Co-scholastic activities shown under the programs.',
    titleLabel: 'Activity name',
    descriptionLabel: 'Description',
  },
  ADMISSION_STEP: {
    label: 'Admission steps',
    singular: 'step',
    description: 'The admission process, shown as numbered steps in display order.',
    titleLabel: 'Step title',
    descriptionLabel: 'Description',
  },
  ADMISSION_DOCUMENT: {
    label: 'Documents',
    singular: 'document',
    description: 'Documents required at admission.',
    titleLabel: 'Document',
  },
  ADMISSION_NOTE: {
    label: 'Notes',
    singular: 'note',
    description: 'Important admission notes and rules.',
    titleLabel: 'Note',
  },
  TIMING: {
    label: 'Timings',
    singular: 'timing',
    description: 'School timings, e.g. Summer / Winter session.',
    titleLabel: 'Label',
    descriptionLabel: 'Timing',
  },
  UNIFORM: {
    label: 'Uniform',
    singular: 'uniform entry',
    description: 'School uniform by season or class.',
    titleLabel: 'Label',
    descriptionLabel: 'Details',
  },
};

const CATEGORY_KEYS = Object.keys(CATEGORIES) as WebsiteInfoCategory[];

/**
 * Website Settings → Academics & Admissions. One tab for every simple list on
 * the site — pick a list with the pills, then add/edit/delete its entries.
 * Every field is optional; empty lists hide their block on the website.
 */
export default function WebsiteInfoItemTab() {
  const [category, setCategory] = useState<WebsiteInfoCategory>('PROGRAM');

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {CATEGORY_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setCategory(key)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              key === category ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {CATEGORIES[key].label}
          </button>
        ))}
      </div>
      {/* Keyed so switching lists starts from a clean load. */}
      <CategoryList key={category} category={category} />
    </div>
  );
}

function CategoryList({ category }: { category: WebsiteInfoCategory }) {
  const config = CATEGORIES[category];
  const { items, loading, error, deletingId, remove, reload } = useEntityList(
    () => getWebsiteInfoItems(category),
    deleteWebsiteInfoItem,
    (item) => item.id,
    `Could not load ${config.label.toLowerCase()}.`,
    `Could not delete that ${config.singular}.`,
  );
  const [editing, setEditing] = useState<WebsiteInfoItem | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const close = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const columns: DataTableColumn<WebsiteInfoItem>[] = [
    {
      key: 'title',
      header: config.titleLabel,
      render: (item) => (
        <div>
          <p className="font-semibold text-slate-900">{item.title || '—'}</p>
          {item.subtitle && <p className="text-xs font-medium text-brand-700">{item.subtitle}</p>}
          {item.description && <p className="text-xs text-slate-500">{truncate(item.description, 90)}</p>}
        </div>
      ),
    },
    {
      key: 'displayOrder',
      header: 'Order',
      align: 'center',
      render: (item) => <span className="text-slate-600">{item.displayOrder}</span>,
    },
    {
      key: 'active',
      header: 'Status',
      render: (item) => <StatusBadge active={item.active} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      widthClassName: 'w-20',
      render: (item) => (
        <div className="flex items-center justify-end gap-1">
          <IconButton
            icon={Pencil}
            label="Edit"
            variant="primary"
            onClick={() => {
              setEditing(item);
              setFormOpen(true);
            }}
          />
          <IconButton icon={Trash2} label="Delete" variant="danger" loading={deletingId === item.id} onClick={() => remove(item.id)} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      <EntityToolbar
        icon={BookOpenCheck}
        title={config.label}
        description={config.description}
        addLabel={`Add ${config.singular}`}
        onAdd={() => {
          setEditing(null);
          setFormOpen(true);
        }}
      />
      <ErrorBanner message={error} />
      <DataTable
        columns={columns}
        data={items}
        rowKey={(item) => item.id}
        loading={loading}
        emptyTitle={`No ${config.label.toLowerCase()} yet`}
        emptyDescription="This block stays hidden on the website until you add something."
      />
      {formOpen && (
        <InfoItemFormModal
          category={category}
          item={editing}
          nextOrder={items.reduce((max, item) => Math.max(max, item.displayOrder ?? 0), 0) + 1}
          onClose={close}
          onSaved={async () => {
            close();
            await reload();
          }}
        />
      )}
    </div>
  );
}

function InfoItemFormModal({
  category,
  item,
  nextOrder,
  onClose,
  onSaved,
}: {
  category: WebsiteInfoCategory;
  item: WebsiteInfoItem | null;
  nextOrder: number;
  onClose: () => void;
  onSaved: () => void;
}) {
  const config = CATEGORIES[category];
  const [form, setForm] = useState<WebsiteInfoItemPayload>(() => ({
    category,
    title: item?.title ?? '',
    subtitle: item?.subtitle ?? '',
    description: item?.description ?? '',
    icon: item?.icon ?? '',
    displayOrder: item?.displayOrder ?? nextOrder,
    active: item?.active ?? true,
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const isEditing = !!item;

  const set = <K extends keyof WebsiteInfoItemPayload>(key: K, value: WebsiteInfoItemPayload[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (isEditing) {
        await updateWebsiteInfoItem(item!.id, form);
      } else {
        await createWebsiteInfoItem(form);
      }
      onSaved();
    } catch (err) {
      setError(apiErrorMessage(err, `Could not save the ${config.singular}.`));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      icon={BookOpenCheck}
      title={`${isEditing ? 'Edit' : 'Add'} ${config.singular}`}
      subtitle={config.description}
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="website-info-item-form" loading={saving}>
            {isEditing ? 'Save changes' : 'Create'}
          </Button>
        </>
      }
    >
      <form id="website-info-item-form" onSubmit={handleSubmit} className="grid gap-3.5">
        <TextField label={config.titleLabel} value={form.title ?? ''} onChange={(e) => set('title', e.target.value)} />
        {config.subtitleLabel && (
          <TextField label={config.subtitleLabel} value={form.subtitle ?? ''} onChange={(e) => set('subtitle', e.target.value)} />
        )}
        {config.descriptionLabel && (
          <TextareaField
            label={config.descriptionLabel}
            rows={3}
            value={form.description ?? ''}
            onChange={(e) => set('description', e.target.value)}
          />
        )}
        <div className="grid grid-cols-2 gap-3.5">
          <TextField
            label="Display order"
            type="number"
            value={form.displayOrder}
            onChange={(e) => set('displayOrder', Number(e.target.value))}
          />
          <div className="flex items-end pb-2">
            <CheckboxField label="Show on website" checked={form.active} onChange={(e) => set('active', e.target.checked)} />
          </div>
        </div>
        {error && <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>}
      </form>
    </Modal>
  );
}
