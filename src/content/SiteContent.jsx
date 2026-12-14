import { createContext, useContext, useEffect, useState } from 'react';
import { getSiteContent } from '../api';
import { CONTENT_DEFAULTS } from './siteDefaults';

// Page text, images and contact details. Starts with the built-in defaults
// so the page renders immediately, then switches to what admins saved.
const SiteContentContext = createContext(CONTENT_DEFAULTS);

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(CONTENT_DEFAULTS);

  useEffect(() => {
    let cancelled = false;
    getSiteContent()
      .then((fromApi) => {
        if (cancelled || !fromApi) return;
        const merged = { ...CONTENT_DEFAULTS };
        for (const key of Object.keys(CONTENT_DEFAULTS)) {
          if (fromApi[key] && typeof fromApi[key] === 'object') merged[key] = fromApi[key];
        }
        setContent(merged);
      })
      .catch((err) => console.warn('Site content could not be loaded, using built-in text:', err.message));
    return () => {
      cancelled = true;
    };
  }, []);

  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent(key) {
  const content = useContext(SiteContentContext);
  return key ? content[key] || CONTENT_DEFAULTS[key] : content;
}

// Phone number for tel: links.
export const telHref = (phone) => `tel:${String(phone || '').replace(/[^\d+]/g, '')}`;

// WhatsApp link (assumes India +91 for 10-digit numbers).
export function whatsappHref(number) {
  let digits = String(number || '').replace(/\D/g, '');
  if (digits.length === 10) digits = `91${digits}`;
  return digits ? `https://wa.me/${digits}` : '';
}
