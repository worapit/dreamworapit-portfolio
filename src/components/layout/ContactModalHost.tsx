'use client';

import { useEffect, useState } from 'react';
import ContactModal from '@/components/narrative/ContactModal';

/** Fire this from anywhere to open the contact form. */
export const CONTACT_MODAL_EVENT = 'open-contact-modal';

export function openContactModal() {
  window.dispatchEvent(new Event(CONTACT_MODAL_EVENT));
}

/**
 * Mounted once in the root layout, outside any transformed ancestor, so
 * the modal's position:fixed resolves against the viewport.
 */
export default function ContactModalHost() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(CONTACT_MODAL_EVENT, onOpen);
    return () => window.removeEventListener(CONTACT_MODAL_EVENT, onOpen);
  }, []);

  return <ContactModal open={open} onClose={() => setOpen(false)} />;
}
