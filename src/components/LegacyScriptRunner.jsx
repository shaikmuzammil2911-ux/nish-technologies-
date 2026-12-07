'use client';

import { useEffect } from 'react';

export default function LegacyScriptRunner({ scriptSrc }) {
  useEffect(() => {
    const existing = document.querySelector(`script[data-nti-script="${scriptSrc}"]`);
    if (existing) {
      if (scriptSrc.startsWith('/js/app.js') && typeof window.initNTIApp === 'function') {
        window.initNTIApp();
      } else if (scriptSrc.startsWith('/js/domainsPage.js') && typeof window.initDomainsPage === 'function') {
        window.initDomainsPage();
      }
      return;
    }

    const script = document.createElement('script');
    script.type = 'module';
    script.src = scriptSrc;
    script.dataset.ntiScript = scriptSrc;
    document.body.appendChild(script);
  }, [scriptSrc]);

  return null;
}
