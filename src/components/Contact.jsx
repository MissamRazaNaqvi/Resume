import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import SpotlightSection from './SpotlightSection';
import { portfolioData } from '../data/portfolio';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isSafeHttpUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url);
}

export default function Contact() {
  const { personal, contactSection } = portfolioData;
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusNotice, setStatusNotice] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEndpoint = isSafeHttpUrl(personal.contactFormEndpoint);
  const hasLinkedIn = isSafeHttpUrl(personal.social.linkedin);
  const hasGitHub = isSafeHttpUrl(personal.social.github);

  const validate = () => {
    const nextErrors = {};
    const name = formState.name.trim();
    const email = formState.email.trim();
    const subject = formState.subject.trim();
    const message = formState.message.trim();

    if (name.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (message.length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (statusNotice) {
      setStatusNotice(null);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setStatusNotice({
        type: 'info',
        text: `Copy unavailable in this browser. Reach me directly at ${personal.contact.email}.`,
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: formState.name.trim(),
      email: formState.email.trim(),
      subject: formState.subject.trim(),
      message: formState.message.trim(),
    };

    if (hasEndpoint) {
      setIsSubmitting(true);
      try {
        const response = await fetch(personal.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        setFormState(INITIAL_FORM);
        setStatusNotice({
          type: 'success',
          text: 'Your message was submitted. Thank you for reaching out!',
        });
      } catch {
        setStatusNotice({
          type: 'error',
          text: `Could not reach the form service. Please email directly at ${personal.contact.email}.`,
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    const mailtoSubject = encodeURIComponent(payload.subject);
    const mailtoBody = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`
    );
    window.location.href = `mailto:${personal.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatusNotice({
      type: 'info',
      text: `Opening your default email client addressed to ${personal.contact.email}.`,
    });
  };

  return (
    <SpotlightSection
      id="contact"
      className="border-b border-slate-200/70 bg-[var(--bg-section-alt)] py-11 dark:border-white/[0.07] sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Contact"
          title={
            <>
              {contactSection.headingLine1}
              <span className="block text-blue-600 dark:text-blue-400">
                {contactSection.headingLine2}
              </span>
            </>
          }
          subtitle={contactSection.description}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Unboxed Direct Contact Info & Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="min-w-0 space-y-6 lg:col-span-5"
          >
            <div className="divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-white/[0.08] dark:border-white/[0.08]">
              <div className="flex items-center justify-between gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-blue-500/[0.05] dark:hover:bg-white/[0.03]">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${personal.contact.email}`}
                      className="block break-all text-sm font-semibold text-slate-900 transition hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                    >
                      {personal.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-blue-500/[0.05] dark:hover:bg-white/[0.03]">
                <Phone className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Phone
                  </p>
                  <a
                    href={personal.contact.phoneHref}
                    className="block text-sm font-semibold text-slate-900 transition hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                  >
                    {personal.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-blue-500/[0.05] dark:hover:bg-white/[0.03]">
                <MapPin className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    {personal.contact.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Social Links */}
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Elsewhere
              </p>
              <div className="flex flex-wrap items-center gap-6">
                {hasGitHub ? (
                  <a
                    href={personal.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 transition hover:text-blue-600 dark:text-zinc-200 dark:hover:text-blue-400"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                ) : null}

                {hasLinkedIn ? (
                  <a
                    href={personal.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 transition hover:text-blue-600 dark:text-zinc-200 dark:hover:text-blue-400"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>

          {/* Clean Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.12)] transition-all duration-300 hover:border-blue-500/35 focus-within:border-blue-500/45 dark:border-white/[0.08] dark:bg-white/[0.025] dark:shadow-none dark:hover:border-blue-400/30 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none dark:border-white/12 dark:bg-[#111520] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-500"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    autoComplete="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none dark:border-white/12 dark:bg-[#111520] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-500"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={160}
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Role inquiry, project collaboration, or question"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none dark:border-white/12 dark:bg-[#111520] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-500"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.subject}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={2500}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Share a bit about the role, timeline, or project details..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none dark:border-white/12 dark:bg-[#111520] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-500"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.message}</p>
                ) : null}
              </div>

              {statusNotice ? (
                <div
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                    statusNotice.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                      : statusNotice.type === 'error'
                        ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300'
                        : 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-200'
                  }`}
                >
                  {statusNotice.text}
                </div>
              ) : null}

              <div className="flex flex-col items-start gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>

                {!hasEndpoint ? (
                  <span className="text-xs text-slate-500 dark:text-zinc-400">
                    Opens your email client to send directly.
                  </span>
                ) : null}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </SpotlightSection>
  );
}
