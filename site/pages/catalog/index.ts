import { inputEntries } from './inputs';
import { overlayEntries } from './overlays';
import { surfaceEntries } from './surfaces';
import type { ComponentCategory, ComponentEntry } from './types';

export type { ComponentCategory, ComponentEntry, ExampleDoc, PropDoc } from './types';

export const componentCategories: readonly ComponentCategory[] = [
  'Inputs & Controls',
  'Layout & Surfaces',
  'Navigation',
  'Overlays & Menus',
  'Feedback & Data',
];

export const componentCatalog: readonly ComponentEntry[] = [
  ...inputEntries,
  ...surfaceEntries,
  ...overlayEntries,
].sort((left, right) => left.name.localeCompare(right.name));
