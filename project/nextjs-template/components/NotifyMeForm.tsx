'use client';

import Link from 'next/link';
import { useFormState, useFormStatus } from 'react-dom';
import { subscribeWhitepaper } from '@/app/knowledge/actions';
import { NOTIFY_CONSENT_TEXT } from '@/lib/whitepapers';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn-primary text-xs px-4 py-2 shrink-0" disabled={pending}>
      {pending ? 'Saving…' : 'Notify me'}
    </button>
  );
}

// P2.3 "Notify me" field for a whitepaper marked Coming soon.
export default function NotifyMeForm({ paper }: { paper: string }) {
  const [state, action] = useFormState(subscribeWhitepaper, null);

  if (state?.success) {
    return <p className="text-sm text-accent" role="status">Thanks. We&rsquo;ll email you when {paper} is out.</p>;
  }

  const inputId = `notify-${paper}`;
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="paper" value={paper} />
      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label htmlFor={inputId} className="label block">Get it when it&rsquo;s published</label>
      <div className="flex flex-wrap gap-2">
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="name@firm.com"
          className="min-w-0 flex-1 card px-4 py-2 text-sm bg-surface focus:outline-none focus:border-accent placeholder:text-zinc-600"
        />
        <SubmitButton />
      </div>
      {state?.success === false && state.error && (
        <p className="text-sm text-red-400" role="alert">{state.error}</p>
      )}
      <p className="text-xs text-mute leading-relaxed">
        {NOTIFY_CONSENT_TEXT} <Link href="/legal/privacy" className="underline hover:text-accent">Privacy</Link>
      </p>
    </form>
  );
}
