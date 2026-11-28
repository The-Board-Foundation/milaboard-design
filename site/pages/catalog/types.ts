import type { ReactElement } from 'react';
import type { componentSlugs } from '../slugs';

export type ComponentSlug = (typeof componentSlugs)[number];

export type ComponentCategory =
  | 'Inputs & Controls'
  | 'Layout & Surfaces'
  | 'Navigation'
  | 'Overlays & Menus'
  | 'Feedback & Data';

export interface PropDoc {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

export interface ExampleDoc {
  id: string;
  title: string;
  description?: string;
  Demo: () => ReactElement;
  code: string;
}

export interface ComponentEntry {
  slug: ComponentSlug;
  name: string;
  category: ComponentCategory;
  description: string;
  keywords: string[];
  exports: string[];
  cssClasses: string[];
  tokens?: string[];
  galleryPreview: ReactElement;
  Demo: () => ReactElement;
  code: string;
  usageCode?: string;
  cssExample?: string;
  usage: string;
  accessibility?: string;
  examples?: ExampleDoc[];
  props: PropDoc[];
}
