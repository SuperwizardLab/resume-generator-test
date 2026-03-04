import React from 'react';
import TemplateOne from './TemplateOne/TemplateOne';
import TemplateTwo from './TemplateTwo/TemplateTwo';
import type { ResumeType } from '../schema/resumeSchema';
import type { StyleState } from '../store/slices/styleSlice';

export interface TemplateProps {
  resume: Partial<ResumeType>;
  style: Record<string, string>;
}

export interface TemplateConfig {
  key: string;
  name: string;
  description: string;
  component: React.FC<TemplateProps>;
}

/**
 * Central template registry.
 * To add a new template:
 *   1. Create your component in src/templates/YourTemplate/
 *   2. Import it here and add an entry to this array.
 *   No other file needs to change.
 */
export const templateRegistry: TemplateConfig[] = [
  {
    key: 'templateOne',
    name: 'Classic',
    description: 'Two-column layout with sidebar. Great for experienced professionals.',
    component: TemplateOne,
  },
  {
    key: 'templateTwo',
    name: 'Modern',
    description: 'Clean single-column design. Minimalist and easy to scan.',
    component: TemplateTwo,
  },
];

export type TemplateKey = string;

/** Lookup a registered template by key, falling back to the first entry. */
export function getTemplate(key: string): TemplateConfig {
  return templateRegistry.find(t => t.key === key) ?? templateRegistry[0];
}

// Suppress unused-import warning — StyleState is re-exported for consumers
export type { StyleState };
