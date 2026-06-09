import { ReactNode } from 'react';

export type Role = 'admin' | 'manager';

export type Section =
  | 'dashboard'
  | 'events'
  | 'clients'
  | 'crews'
  | 'eventTypes'
  | 'pricing'
  | 'payments'
  | 'reports';

export type Mode = 'list' | 'details' | 'form';

export type FieldValue = string | number | boolean;

export type Entity = Record<string, FieldValue>;

export type ViewState = {
  section: Section;
  mode: Mode;
  selectedId?: number;
};

export type DatasetMap = Record<Section, Entity[]>;

export type SectionMeta = {
  label: string;
  description: string;
  icon?: ReactNode;
};
