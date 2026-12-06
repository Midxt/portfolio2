import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  narrow?: boolean;
  headingLevel?: 1 | 2;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  narrow = false,
  headingLevel = 2,
}: SectionProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  return (
    <section id={id} className={cn('section', className)}>
      <div className={cn('container', narrow && 'container--narrow')}>
        <Reveal>
          <header className="section__header">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <Heading className="section__title">{title}</Heading>
            {description ? <p className="section__description">{description}</p> : null}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
