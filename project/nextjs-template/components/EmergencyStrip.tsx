'use client';
import Link from 'next/link';
import { EMERGENCY_STRIP, PHONE_DISPLAY, PHONE_TEL } from '@/lib/ai-positioning';

// P2.4: slim, dismissible bar above the header on every page.
// The dismissal is remembered in localStorage. The inline script in app/layout.tsx reads it
// before first paint and sets html[data-strip="off"], so a dismissed strip never flashes
// in and shifts the page down.
export const STRIP_STORAGE_KEY = 'ce-strip';

export default function EmergencyStrip() {
  const dismiss = () => {
    document.documentElement.setAttribute('data-strip', 'off');
    try { localStorage.setItem(STRIP_STORAGE_KEY, 'dismissed'); } catch (_) {}
  };

  return (
    <div className="emergency-strip" role="region" aria-label="24/7 incident line">
      <div className="max-w-page mx-auto px-6 lg:px-10 py-2 flex items-center gap-2 sm:gap-3">
        <span className="strip-dot shrink-0 hidden sm:block" aria-hidden="true" />
        <div className="min-w-0 flex-1 flex flex-wrap items-center gap-x-4 gap-y-1">
          <p className="min-w-0">
            <strong className="font-semibold">{EMERGENCY_STRIP.lead}</strong>{' '}
            <span className="hidden sm:inline">{EMERGENCY_STRIP.body}</span>
          </p>
          <span className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1">
            <Link href={EMERGENCY_STRIP.href} className="strip-link">{EMERGENCY_STRIP.linkLabel}</Link>
            <a href={`tel:${PHONE_TEL}`} className="strip-link num">{PHONE_DISPLAY}</a>
          </span>
        </div>
        <button type="button" onClick={dismiss} className="strip-close shrink-0" aria-label="Dismiss the incident line banner">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
