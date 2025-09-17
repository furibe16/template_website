'use client';

import { useEffect, useState } from 'react';

function hasConsentCookie() {
  if (typeof document === 'undefined') return true;
  return /(?:^|; )CONSENT=1(?:;|$)/.test(document.cookie);
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show banner only if consent hasn't been given
    setVisible(!hasConsentCookie());
  }, []);

  const accept = () => {
    // 1 year
    document.cookie = `CONSENT=1; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    setVisible(false);
  };

  const decline = () => {
    document.cookie = `CONSENT=0; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border bg-white p-4 shadow-md">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-700">
              We use cookies to enhance your experience. By clicking "Accept", you agree to the storing of cookies on your device. You can change your preference at any time.
            </p>
            <div className="flex items-center gap-2">
              <button
                className="rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                onClick={decline}
              >
                Decline
              </button>
              <button
                className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-black"
                onClick={accept}
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
