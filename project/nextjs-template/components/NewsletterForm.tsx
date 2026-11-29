'use client';

import Link from 'next/link';
import { useFormState, useFormStatus } from 'react-dom';
import { subscribeNewsletter } from '@/app/newsletter/actions';
import { EDITIONS, NEWSLETTER_CONSENT_TEXT, NO_SPAM_LINE } from '@/lib/newsletter';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn-primary shrink-0" disabled={pending}>
      {pending ? 'Subscribing…' : 'Subscribe →'}
    </button>
  );
}

export default function NewsletterForm() {
  const [state, action] = useFormState(subscribeNewsletter, null);

  if (state?.success) {
    return (
      <div className="card p-8 lg:p-10" role="status">
        <div className="label mb-4">[ Subscribed ]</div>
        <h2 className="display text-3xl mb-3">You&rsquo;re on the list.</h2>
        <p className="text-mute">
          {state.editions?.length ? <>You&rsquo;ll receive {state.editions.join(', ')}. </> : null}
          Every email has a one-click unsubscribe link.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="card p-8 lg:p-10 space-y-6">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <fieldset>
        <legend className="label mb-4">Choose your editions</legend>
        <div className="grid gap-3">
          {EDITIONS.map((e) => (
            <label key={e.key} className="edition-option card p-5 flex gap-4 cursor-pointer">
              <input type="checkbox" name="editions" value={e.key} className="mt-1 w-4 h-4 accent-accent shrink-0" />
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                  <span className="text-lg font-medium">{e.name}</span>
                  {/* The Brief carries its cadence in its name, so the tag would repeat it. */}
                  {!e.name.includes(e.cadence) && (
                    <span className="mono text-xs text-accent uppercase tracking-wider">{e.cadence}</span>
                  )}
                </span>
                <span className="block text-sm text-mute leading-relaxed">{e.desc}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="newsletter-email" className="label block mb-2">Work email</label>
        <div className="flex flex-wrap gap-3">
          <input
            id="newsletter-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="name@firm.com"
            className="min-w-0 flex-1 card p-4 text-sm bg-surface focus:outline-none focus:border-accent placeholder:text-zinc-600"
          />
          <SubmitButton />
        </div>
        <p className="text-sm text-accent mt-3">{NO_SPAM_LINE}</p>
      </div>
      {state?.success === false && state.error && (
        <p className="text-sm text-red-400" role="alert">{state.error}</p>
      )}
      <p className="text-xs text-mute leading-relaxed">
        {NEWSLETTER_CONSENT_TEXT} <Link href="/legal/privacy" className="underline hover:text-accent">Privacy</Link>
      </p>
    </form>
  );
}
