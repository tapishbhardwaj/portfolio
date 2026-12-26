import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SocialLinks } from '../components/SocialLinks';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent'; message: string }
  | { kind: 'fallback'; message: string; mailtoUrl: string; summaryText: string }
  | { kind: 'error'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please add a brief subject line.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return errors;
}

interface ContactProps {
  onNotify: (message: string) => void;
}

export function Contact({ onNotify }: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ kind: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      onNotify('Email address copied to clipboard');
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onNotify('Could not copy automatically — please use the email link.');
    }
  };

  const handleCopyDraft = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Message draft copied to clipboard');
    } catch {
      onNotify('Unable to copy automatically — please select and copy the text.');
    }
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.kind !== 'idle' && status.kind !== 'submitting') {
      setStatus({ kind: 'idle' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validateForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const bodyText = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(
      `Hi Tapish,\n\n${values.message.trim()}\n\nBest,\n${values.name.trim()} (${values.email.trim()})`
    )}`;

    // If Formspree (or another JSON endpoint) is configured, send live request
    if (PROFILE.formspreeEndpoint) {
      setStatus({ kind: 'submitting' });
      try {
        const response = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error('Request failed');
        }

        setValues({ name: '', email: '', subject: '', message: '' });
        setStatus({
          kind: 'sent',
          message: 'Thank you! Your message has been delivered to Tapish.',
        });
      } catch {
        setStatus({
          kind: 'error',
          message:
            'Could not send via the configured form endpoint right now. Please try emailing directly at ' +
            PROFILE.email +
            '.',
        });
      }
      return;
    }

    // Honest fallback when no backend email endpoint is configured
    setStatus({
      kind: 'fallback',
      message:
        'Your message is validated and ready to send. Open this pre-filled draft in your email app or copy it to your clipboard below.',
      mailtoUrl,
      summaryText: bodyText,
    });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="08"
            eyebrow="Contact"
            title="Let's Build Something"
            accentWord="Together."
            subtitle="Have an internship opportunity, collaboration idea, or feedback on a project? Feel free to reach out directly."
          />
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-info" delay={60}>
            <p className="contact-info__lead">
              I&apos;m actively looking for frontend development opportunities and internships where I can contribute clean, thoughtful UI work and keep growing as an engineer.
            </p>

            <div className="contact-cards">
              <div className="contact-item">
                <span className="contact-item__icon">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <a href={`mailto:${PROFILE.email}`} className="contact-item__body">
                  <span className="contact-item__label">Email</span>
                  <span className="contact-item__value">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  className="contact-item__copy"
                  aria-label="Copy email address"
                  title="Copy email"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <a href={PROFILE.phoneHref} className="contact-item">
                <span className="contact-item__icon">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <span className="contact-item__body">
                  <span className="contact-item__label">Phone</span>
                  <span className="contact-item__value">{PROFILE.phone}</span>
                </span>
              </a>

              <div className="contact-item">
                <span className="contact-item__icon">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div className="contact-item__body">
                  <span className="contact-item__label">Location</span>
                  <span className="contact-item__value">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div style={{ paddingTop: '0.35rem' }}>
              <SocialLinks />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Your full name"
                      className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                    />
                    {errors.name && (
                      <span id="err-name" className="form-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && (
                      <span id="err-email" className="form-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    placeholder="Frontend internship, project inquiry, or hello"
                    className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'err-subject' : undefined}
                  />
                  {errors.subject && (
                    <span id="err-subject" className="form-error" role="alert">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Tell me about your role, project, or idea..."
                    className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                  />
                  {errors.message && (
                    <span id="err-message" className="form-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {status.kind === 'sent' && (
                  <div className="form-banner form-banner--success" role="status">
                    <span>{status.message}</span>
                  </div>
                )}

                {status.kind === 'error' && (
                  <div className="form-banner form-banner--error" role="alert">
                    <span>{status.message}</span>
                  </div>
                )}

                {status.kind === 'fallback' && (
                  <div className="form-banner form-banner--info" role="status">
                    <span>{status.message}</span>
                    <div className="form-banner__actions">
                      <Button href={status.mailtoUrl} variant="primary" size="sm">
                        Open in Email App
                        <ExternalLink size={14} aria-hidden="true" />
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleCopyDraft(status.summaryText)}
                      >
                        <Copy size={14} aria-hidden="true" />
                        Copy Draft
                      </Button>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  disabled={status.kind === 'submitting'}
                >
                  <Send size={16} aria-hidden="true" />
                  {status.kind === 'submitting' ? 'Sending...' : 'Send Message'}
                </Button>

                {!PROFILE.formspreeEndpoint && (
                  <p className="form-hint">
                    Submitting opens your validated draft in your email app or lets you copy it with one click.
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
