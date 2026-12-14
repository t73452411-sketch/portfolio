import React, { useState } from 'react';
import {
  Send,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { SOCIAL_LINKS } from '../data/socials';
import { MagneticButton } from './MagneticButton';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'sent' | 'no-backend' | 'error'
  >('idle');
  const [serverError, setServerError] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please specify a brief subject.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please include a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('idle');
      return;
    }

    // Never pretend a message was sent if no backend endpoint is configured
    if (!PROFILE_DATA.contactEndpoint.trim()) {
      setSubmitState('no-backend');
      return;
    }

    try {
      setSubmitState('submitting');
      setServerError('');
      const res = await fetch(PROFILE_DATA.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error(`Endpoint responded with status ${res.status}`);
      }

      setSubmitState('sent');
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitState('error');
      setServerError(
        err instanceof Error ? err.message : 'Network error while dispatching message.'
      );
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject || 'Game Design Collaboration Inquiry');
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
    );
    return `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback safely ignored
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#10131B]/55 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-14 border-b border-white/10 pb-8">
          <p className="font-mono text-xs tracking-[0.22em] text-[#A6FF4D]">
            07 // TRANSMISSION TERMINAL
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F4F4] sm:text-5xl">
            LET&apos;S BUILD SOMETHING EXTRAORDINARY.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8B909C]">
            Have a game idea, collaboration opportunity, or an interesting challenge? Let&apos;s
            talk.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="hud-frame space-y-6 bg-[#08090D] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs tracking-[0.16em] text-[#F4F4F4]"
                  >
                    NAME *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="w-full border border-white/15 bg-[#10131B] px-4 py-3 text-sm text-[#F4F4F4] placeholder-[#8B909C]/60 focus:border-[#A6FF4D] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-xs text-[#FF5E7E]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs tracking-[0.16em] text-[#F4F4F4]"
                  >
                    EMAIL *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => setValues({ ...values, email: e.target.value })}
                    placeholder="alex@studio.dev"
                    className="w-full border border-white/15 bg-[#10131B] px-4 py-3 text-sm text-[#F4F4F4] placeholder-[#8B909C]/60 focus:border-[#A6FF4D] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-xs text-[#FF5E7E]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs tracking-[0.16em] text-[#F4F4F4]"
                >
                  SUBJECT *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => setValues({ ...values, subject: e.target.value })}
                  placeholder="Game Design Collaboration / Studio Role"
                  className="w-full border border-white/15 bg-[#10131B] px-4 py-3 text-sm text-[#F4F4F4] placeholder-[#8B909C]/60 focus:border-[#A6FF4D] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 font-mono text-xs text-[#FF5E7E]">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs tracking-[0.16em] text-[#F4F4F4]"
                >
                  MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => setValues({ ...values, message: e.target.value })}
                  placeholder="Tell me about the world, mechanics, or team challenge you're exploring..."
                  className="w-full resize-y border border-white/15 bg-[#10131B] px-4 py-3 text-sm text-[#F4F4F4] placeholder-[#8B909C]/60 focus:border-[#A6FF4D] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-xs text-[#FF5E7E]">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <MagneticButton
                  type="submit"
                  disabled={submitState === 'submitting'}
                  cursorLabel="SEND"
                  className="inline-flex items-center gap-3 bg-[#A6FF4D] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#08090D] transition-colors hover:bg-[#b8ff70] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitState === 'submitting' ? 'TRANSMITTING...' : 'SEND MESSAGE'}</span>
                </MagneticButton>

                <span className="font-mono text-[11px] text-[#8B909C]">
                  {PROFILE_DATA.contactEndpoint
                    ? 'ENDPOINT CONNECTED'
                    : 'DIRECT EMAIL READY'}
                </span>
              </div>

              {/* Honest Submission States */}
              {submitState === 'sent' && (
                <div
                  role="status"
                  className="border border-[#A6FF4D]/50 bg-[#A6FF4D]/10 p-4 font-mono text-xs text-[#A6FF4D]"
                >
                  Transmission received successfully. Thank you for reaching out.
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="border border-[#FF5E7E]/50 bg-[#FF5E7E]/10 p-4 font-mono text-xs text-[#FF5E7E]"
                >
                  Delivery failed: {serverError}
                </div>
              )}

              {submitState === 'no-backend' && (
                <div
                  role="status"
                  className="space-y-3 border border-[#6B7CFF]/50 bg-[#6B7CFF]/10 p-4"
                >
                  <div className="flex items-start gap-2.5 text-xs text-[#F4F4F4]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7CFF]" />
                    <p>
                      <strong>Form validated!</strong> No live backend API is configured in{' '}
                      <code className="text-[#A6FF4D]">PROFILE_DATA.contactEndpoint</code> yet, so
                      this site will not pretend to send a server request. Dispatch directly via
                      your email client instead:
                    </p>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 border border-[#A6FF4D] bg-[#A6FF4D] px-4 py-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#08090D]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    OPEN PRE-FILLED EMAIL CLIENT
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Direct Email & Social Links */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
            <div className="border border-white/12 bg-[#08090D] p-6">
              <p className="font-mono text-xs tracking-[0.18em] text-[#A6FF4D]">
                DIRECT FREQUENCY
              </p>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="mt-3 flex items-center gap-3 font-display text-xl font-bold text-[#F4F4F4] transition-colors hover:text-[#A6FF4D] sm:text-2xl"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#6B7CFF]" />
                <span className="break-all">{PROFILE_DATA.email}</span>
              </a>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#10131B] px-4 py-2 font-mono text-xs tracking-[0.14em] text-[#F4F4F4] transition-colors hover:border-[#A6FF4D]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A6FF4D]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent('Collaboration Inquiry')}`}
                  className="inline-flex items-center gap-2 border border-[#6B7CFF]/50 bg-[#6B7CFF]/10 px-4 py-2 font-mono text-xs tracking-[0.14em] text-[#6B7CFF] transition-colors hover:bg-[#6B7CFF] hover:text-[#08090D]"
                >
                  START A COLLABORATION
                </a>
              </div>
            </div>

            {/* Social Network Links */}
            <div className="border border-white/12 bg-[#08090D] p-6">
              <p className="mb-4 font-mono text-xs tracking-[0.18em] text-[#8B909C]">
                EXTERNAL NETWORKS
              </p>
              <div className="divide-y divide-white/10">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-3.5 transition-colors hover:text-[#A6FF4D]"
                  >
                    <div>
                      <p className="font-display text-base font-semibold text-[#F4F4F4] group-hover:text-[#A6FF4D]">
                        {social.name}
                      </p>
                      <p className="font-mono text-[11px] text-[#8B909C]">
                        {social.handle} — {social.description}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8B909C] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A6FF4D]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
