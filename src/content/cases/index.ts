import type { CaseStudy } from './types';
import { CREATE_EDIT_POST } from './create-edit-post';
import { CREDIT_PACKAGE } from './credit-package';
import { DESIGN_SYSTEM } from './design-system';
import { SDQUEUE } from './sdqueue';

/** Every case study that has a page. A slug missing here 404s. */
export const CASES: Record<string, CaseStudy> = {
  [CREATE_EDIT_POST.slug]: CREATE_EDIT_POST,
  [CREDIT_PACKAGE.slug]: CREDIT_PACKAGE,
  [DESIGN_SYSTEM.slug]: DESIGN_SYSTEM,
  [SDQUEUE.slug]: SDQUEUE,
};

export const CASE_SLUGS = Object.keys(CASES);
