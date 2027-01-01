import type { CaseStudy } from './types';
import { CREDIT_PACKAGE } from './credit-package';
import { DESIGN_SYSTEM } from './design-system';

/** Every case study that has a page. A slug missing here 404s. */
export const CASES: Record<string, CaseStudy> = {
  [CREDIT_PACKAGE.slug]: CREDIT_PACKAGE,
  [DESIGN_SYSTEM.slug]: DESIGN_SYSTEM,
};

export const CASE_SLUGS = Object.keys(CASES);
