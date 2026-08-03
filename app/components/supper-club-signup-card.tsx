'use client';

import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';

type SignupApiResponse = {
  message?: string;
  warnings?: string[];
  alreadyMember?: boolean;
};

type SubmitState = 'idle' | 'loading';

export default function SupperClubSignupCard() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<SubmitState>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) {
      toast.error('Please enter your email address.');
      return;
    }

    if (!consent) {
      toast.error('Please confirm your membership consent.');
      return;
    }

    setState('loading');

    try {
      const response = await fetch('/api/members/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          consent,
        }),
      });

      const result = (await response.json().catch(() => ({}))) as SignupApiResponse;

      if (!response.ok) {
        toast.error(result.message ?? 'Something went wrong. Please try again.');
        setState('idle');
        return;
      }

      // Show success toast
      toast.success(result.message ?? 'You are officially a member of the Secret Garden Supper Club.', {
        duration: 5000,
      });

      // Show warnings as separate toasts if any
      if (result.warnings && result.warnings.length > 0) {
        result.warnings.forEach((warning) => {
          toast.warning(warning, { duration: 4000 });
        });
      }

      // Reset form only if not already a member
      if (!result.alreadyMember) {
        setEmail('');
        setConsent(false);
      } else {
        toast.info('You are already a member of the Secret Garden Supper Club.', { duration: 3000 });
      }

      setState('idle');
    } catch {
      toast.error('Unable to submit right now. Please try again in a moment.');
      setState('idle');
    }
  }

  return (
    <section
      className='fade-in-up w-full max-w-xl rounded-2xl px-7 py-6 mt-8 shadow-md transition-all duration-300 hover:shadow-lg'
      style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.54s' }}
      aria-labelledby='supper-club-signup-title'
    >
      <div className='flex items-center justify-between gap-3 flex-wrap'>
        <span
          className='inline-flex rounded-full px-3 py-1 text-[11px] uppercase tracking-widest font-semibold transition-all duration-300'
          style={{ backgroundColor: '#1f312d', color: '#F8D794', border: '1px solid #BB6830' }}
        >
          Supper Club Members Sign Up
        </span>
      </div>

      <h2 id='supper-club-signup-title' className='mt-4 text-2xl sm:text-3xl font-semibold' style={{ color: '#F8D794', fontFamily: 'var(--font-playfair)' }}>
        Join The Secret Garden Supper Club
      </h2>

      <p className='mt-3 text-sm leading-relaxed' style={{ color: '#e0e0e0' }}>
        Get early access to event drops, private dinner announcements, and member-only updates.
      </p>

      <form onSubmit={handleSubmit} className='mt-6 flex flex-col gap-4'>
        <div className='flex flex-col gap-2'>
          <label htmlFor='supper-club-email' className='text-xs uppercase tracking-widest font-medium' style={{ color: '#809076' }}>
            Email Address
          </label>
          <input
            id='supper-club-email'
            type='email'
            name='email'
            required
            autoComplete='email'
            className='supper-input rounded-xl px-4 py-3 text-sm'
            placeholder='you@example.com'
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={state === 'loading'}
          />
        </div>

        <label className='flex items-start gap-3 text-sm transition-colors duration-300 cursor-pointer hover:text-amber-100' style={{ color: '#e0e0e0' }}>
          <input type='checkbox' name='consent' className='supper-checkbox mt-1 shrink-0' checked={consent} onChange={(event) => setConsent(event.target.checked)} disabled={state === 'loading'} />
          <span className='leading-relaxed'>I agree to become a Supper Club member and receive updates from Secret Garden Supper Club.</span>
        </label>

        <button type='submit' className='supper-button rounded-xl px-4 py-3 mt-2 font-semibold text-sm' disabled={state === 'loading'}>
          {state === 'loading' ? (
            <span className='flex items-center justify-center gap-2'>
              <span className='inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent'></span>
              Joining...
            </span>
          ) : (
            'Become A Member'
          )}
        </button>
      </form>
    </section>
  );
}
