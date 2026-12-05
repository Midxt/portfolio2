import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';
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
  const formEnabled = Boolean(contactInfo.formEndpoint);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!contactInfo.formEndpoint) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('submitting');

    try {
      const response = await fetch(contactInfo.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error('Form submission failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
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
          {formEnabled ? (
            <form className="contact-form surface-card" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required autoComplete="name" />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                />
              </div>
              <div className="form-field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" required />
              </div>
              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required />
              </div>
              {status === 'success' ? (
                <p className="form-success" role="status">
                  Message sent. Thank you for reaching out.
                </p>
              ) : null}
              {status === 'error' ? (
                <p className="form-note" role="alert">
                  Something went wrong. Please try email or WhatsApp instead.
                </p>
              ) : null}
              <Button type="submit" variant="primary" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending…' : 'Send message'}
              </Button>
            </form>
          ) : (
            <div className="contact-form surface-card">
              <h3
                style={{
                  margin: '0 0 0.75rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                }}
              >
                Contact form
              </h3>
              <p className="form-note">
                The contact form becomes active once a Formspree endpoint is
                configured. Set <code>VITE_FORMSPREE_ENDPOINT</code> in your
                environment, or update <code>contactInfo.formEndpoint</code>.
                Until then, please use email or WhatsApp so messages are not
                lost.
              </p>
              <div style={{ marginTop: '1rem' }}>
                <Button href={`mailto:${contactInfo.email}`} variant="secondary">
                  Email instead
                </Button>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
