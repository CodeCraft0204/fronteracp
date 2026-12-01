import { useState } from 'react';

type Props = {
  email: string;
  /** Optional form backend (Formspree, Netlify, Basin, a serverless function…). Falls back to mailto: when empty. */
  endpoint?: string;
};

const interests = [
  'Investing with Frontera',
  'Leasing — Wayforest Industrial Park',
  'Leasing / tenant inquiry',
  'Brokerage & tenant representation',
  'Partnership or development opportunity',
  'Media & general',
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm({ email, endpoint }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [via, setVia] = useState<'mailto' | 'api'>('api');

  async function onSubmit(e: { preventDefault(): void; currentTarget: HTMLFormElement }) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = 'Please share your name.';
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? '')) next.email = 'Please enter a valid email address.';
    if (!data.message?.trim()) next.message = 'Tell us a little about your inquiry.';
    if (data.company_website) return; // honeypot
    setErrors(next);
    if (Object.keys(next).length) return;

    if (!endpoint) {
      const body = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.phone && `Phone: ${data.phone}`,
        data.company && `Company: ${data.company}`,
        `Interest: ${data.interest}`,
        '',
        data.message,
      ]
        .filter(Boolean)
        .join('\n');
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(
        `Website inquiry — ${data.interest}`,
      )}&body=${encodeURIComponent(body)}`;
      setVia('mailto');
      setStatus('sent');
      return;
    }

    try {
      setStatus('sending');
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setVia('api');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex min-h-[420px] flex-col justify-center">
        <p className="eyebrow">Thank you</p>
        <p className="mt-4 font-display text-[2.5rem] leading-tight font-light text-teal">
          {via === 'mailto'
            ? 'Your email app should now be open with your message ready to send.'
            : 'We’ve received your note — a member of our team will be in touch.'}
        </p>
        {via === 'mailto' && (
          <p className="mt-4 text-[14px] text-ink/60">
            Nothing opened? Write to us directly at{' '}
            <a className="underline" href={`mailto:${email}`}>
              {email}
            </a>
            .
          </p>
        )}
        <button type="button" onClick={() => setStatus('idle')} className="link-arrow mt-8 self-start">
          Send another message <span className="arrow">→</span>
        </button>
      </div>
    );
  }

  const field =
    'peer w-full border-0 border-b border-teal/20 bg-transparent px-0 pt-6 pb-3 text-[15px] text-ink placeholder-transparent transition-colors focus:border-teal focus:ring-0 focus:outline-none';
  const label =
    'pointer-events-none absolute top-6 left-0 text-[13px] text-ink/50 transition-all duration-300 peer-focus:top-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-[0.24em] peer-focus:text-sage-700 peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:tracking-[0.24em] peer-[:not(:placeholder-shown)]:uppercase';

  const Err = ({ name }: { name: string }) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-[12px] text-[#9d3b2b]">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <div className="relative">
        <input id="name" name="name" placeholder="Full name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
        <label htmlFor="name" className={label}>Full name *</label>
        <Err name="name" />
      </div>
      <div className="relative">
        <input id="email" name="email" type="email" placeholder="Email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
        <label htmlFor="email" className={label}>Email *</label>
        <Err name="email" />
      </div>
      <div className="relative">
        <input id="phone" name="phone" type="tel" placeholder="Phone" autoComplete="tel" className={field} />
        <label htmlFor="phone" className={label}>Phone</label>
      </div>
      <div className="relative">
        <input id="company" name="company" placeholder="Company" autoComplete="organization" className={field} />
        <label htmlFor="company" className={label}>Company</label>
      </div>
      <div className="relative sm:col-span-2">
        <label htmlFor="interest" className="text-[10px] font-semibold tracking-[0.24em] text-sage-700 uppercase">
          I’m interested in
        </label>
        <select
          id="interest"
          name="interest"
          className="mt-2 w-full cursor-pointer appearance-none border-0 border-b border-teal/20 bg-transparent px-0 py-3 text-[15px] text-ink focus:border-teal focus:ring-0 focus:outline-none"
          defaultValue={interests[0]}
        >
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-0 bottom-3 text-teal">↓</span>
      </div>
      <div className="relative sm:col-span-2">
        <textarea id="message" name="message" rows={4} placeholder="Message" className={`${field} resize-none`} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
        <label htmlFor="message" className={label}>How can we help? *</label>
        <Err name="message" />
      </div>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] text-ink/50">* Required fields</p>
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'} <span className="arrow">→</span>
        </button>
      </div>
      {status === 'error' && (
        <p className="text-[13px] text-[#9d3b2b] sm:col-span-2">
          Something went wrong. Please email us directly at{' '}
          <a className="underline" href={`mailto:${email}`}>
            {email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
