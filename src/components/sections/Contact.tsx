import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { collaborationPaths, contactInfo } from '../../data/contact';
import { whatsappLink } from '../../lib/utils';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  );
  const submitting = useRef(false);
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    submitting.current = true;
    setErrorMessage('');
    setStatus('submitting');

    try {
      const response = await fetch(contactInfo.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(20000),
      });

      if (!response.ok) {
        setErrorMessage(
          response.status === 429
            ? 'Too many requests. Please wait a moment before trying again, or contact me by email.'
            : 'Your message could not be sent. Please try again, or use email or WhatsApp.',
        );
        setStatus('error');
        return;
      }
      form.reset();
      setStatus('success');
    } catch {
      setErrorMessage(
        'Unable to confirm delivery. Check your connection and try again, or use email or WhatsApp.',
      );
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Have an idea or project in mind?"
      description="I'm always interested in meaningful conversations, interesting projects, learning opportunities, and collaborations."
    >
      <div className="paths-grid grid-3" style={{ marginBottom: '2rem' }}>
        {collaborationPaths.map((path, index) => (
          <Reveal key={path.id} delay={index * 0.04}>
            <article className="path-card surface-card">
              <h3>{path.title}</h3>
              <p>{path.description}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="contact-grid">
        <Reveal>
          <div>
            <p className="prose">
              Start a conversation about a technical idea, a learning
              opportunity, or a professional connection. Choose the channel that
              works best for you.
            </p>
            <div className="contact-links">
              <a className="contact-link" href={`mailto:${contactInfo.email}`}>
                <Mail size={18} aria-hidden="true" />
                <span>
                  <strong>Email</strong>
                  <span>{contactInfo.email}</span>
                </span>
              </a>
              <a
                className="contact-link"
                href={whatsappLink(
                  contactInfo.whatsapp,
                  'Hello Muhammed, I found your portfolio and would like to connect.',
                )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>
                  <strong>WhatsApp</strong>
                  <span>{contactInfo.whatsappDisplay}</span>
                </span>
              </a>
              <a
                className="contact-link"
                href={contactInfo.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} aria-hidden="true" />
                <span>
                  <strong>GitHub</strong>
                  <span>View repositories and experiments</span>
                </span>
              </a>
              <a
                className="contact-link"
                href={contactInfo.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} aria-hidden="true" />
                <span>
                  <strong>LinkedIn</strong>
                  <span>Connect professionally</span>
                </span>
              </a>
            </div>
            <Button
              href={whatsappLink(
                contactInfo.whatsapp,
                'Hello Muhammed, I would like to discuss a collaboration.',
              )}
              target="_blank"
              rel="noreferrer"
              variant="primary"
            >
              Message on WhatsApp
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <form
            className="contact-form surface-card"
            action={contactInfo.formEndpoint}
            method="POST"
            onSubmit={handleSubmit}
            aria-labelledby="contact-form-title"
            aria-busy={status === 'submitting'}
            onInput={() => {
              if (!submitting.current) setStatus('idle');
            }}
          >
            <h3 id="contact-form-title" className="contact-form__title">Send a message</h3>
            <p className="form-note">All fields are required. I’ll reply to the email address you provide.</p>
            <fieldset className="contact-form__fields" disabled={status === 'submitting'}>
              <legend className="sr-only">Your contact details and message</legend>
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required autoComplete="name" maxLength={120} placeholder="Your name" />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={254}
                  placeholder="you@example.com"
                />
              </div>
              <div className="form-field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" required maxLength={200} placeholder="What would you like to discuss?" />
              </div>
              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required maxLength={5000} rows={6} placeholder="Tell me about your idea, project, or question." />
              </div>
            </fieldset>
            <div className="contact-form__status" aria-live="polite" aria-atomic="true">
              {status === 'success' ? (
                <p className="form-success">
                  Message sent. Thank you for reaching out.
                </p>
              ) : null}
              {status === 'error' ? (
                <p className="form-error">
                  {errorMessage}
                </p>
              ) : null}
            </div>
            <Button type="submit" variant="primary" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending…' : 'Send message'}
            </Button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
