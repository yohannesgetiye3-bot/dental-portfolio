import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type FormState = {
  fullName: string;
  email: string;
  institution: string;
  message: string;
};

type Status = 'idle' | 'sending' | 'success' | 'error';

const initialForm: FormState = {
  fullName: '',
  email: '',
  institution: '',
  message: '',
};

const inputClasses =
  'w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-[15px] text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900';

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<Status>('idle');

  const update = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');

    const { error } = await supabase.from('contact_inquiries').insert({
      full_name: form.fullName.trim(),
      email: form.email.trim(),
      institution: form.institution.trim(),
      message: form.message.trim(),
    });

    if (error) {
      setStatus('error');
      return;
    }

    setForm(initialForm);
    setStatus('success');
  };

  return (
    <form onSubmit={handleSubmit} className="card p-8 lg:p-10">
      <h3 className="text-lg font-bold tracking-tight text-neutral-900">Send a Message</h3>
      <p className="mt-2 text-sm text-neutral-600">
        Tell us about your institution and what you would like to improve.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-neutral-700">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            maxLength={120}
            value={form.fullName}
            onChange={update('fullName')}
            placeholder="Your full name"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-neutral-700">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={160}
            value={form.email}
            onChange={update('email')}
            placeholder="you@example.com"
            className={inputClasses}
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="institution"
            className="mb-2 block text-sm font-medium text-neutral-700"
          >
            Institution Name
          </label>
          <input
            id="institution"
            name="institution"
            type="text"
            required
            maxLength={160}
            value={form.institution}
            onChange={update('institution')}
            placeholder="Hospital or dental clinic name"
            className={inputClasses}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-neutral-700">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            maxLength={2000}
            rows={5}
            value={form.message}
            onChange={update('message')}
            placeholder="How can we help?"
            className={`${inputClasses} resize-y`}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-dark mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? (
          'Sending…'
        ) : (
          <>
            Send Message
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>

      <div aria-live="polite">
        {status === 'success' && (
          <p className="mt-5 flex items-start gap-2 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-700">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neutral-900" aria-hidden="true" />
            Thank you. Your message has been received and our team will get back to you soon.
          </p>
        )}
        {status === 'error' && (
          <p className="mt-5 flex items-start gap-2 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-neutral-900" aria-hidden="true" />
            Something went wrong while sending your message. Please try again in a moment.
          </p>
        )}
      </div>
    </form>
  );
}
