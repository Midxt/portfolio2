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
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  narrow = false,
}: SectionProps) {
  return (
    <section id={id} className={cn('section', className)}>
      <div className={cn('container', narrow && 'container--narrow')}>
        <Reveal>
          <header className="section__header">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2 className="section__title">{title}</h2>
            {description ? <p className="section__description">{description}</p> : null}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
