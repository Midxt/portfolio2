import { Download } from 'lucide-react';
import { cvInfo } from '../../data/principles';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function CV() {
  return (
    <Section
      id="cv"
      eyebrow="Resume"
      title="Downloadable CV."
      description="A professional overview of academic background, technical interests, tutoring experience, and selected project work."
    >
      <Reveal>
        <article className="cv-card surface-card">
          <p>{cvInfo.summary}</p>
          {cvInfo.available ? (
            <div style={{ marginTop: '1.25rem' }}>
              <Button href={cvInfo.path} variant="primary">
                <Download size={16} aria-hidden="true" />
                Download CV
              </Button>
            </div>
          ) : (
            <p className="form-note" style={{ marginTop: '1rem' }}>
              The CV file has not been uploaded yet. Place a PDF at{' '}
              <code>public/cv/Muhammed-Lawal-Idris-CV.pdf</code> and set{' '}
              <code>cvInfo.available</code> to <code>true</code> in{' '}
              <code>src/data/principles.ts</code> when ready.
            </p>
          )}
        </article>
      </Reveal>
    </Section>
  );
}
