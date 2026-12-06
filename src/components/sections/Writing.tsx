import { plannedArticles } from '../../data/articles';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Writing() {
  return (
    <Section
      id="writing"
      eyebrow="Communication"
      title="Technical writing and knowledge sharing."
      description="Clear communication is part of how I work — through tutoring, documentation, reports, and structured explanations."
    >
      <div className="split">
        <Reveal>
          <div className="prose">
            <p>
              I am interested in explaining complex concepts in understandable
              language, preparing technical reports, organising engineering
              information, and creating structured documentation.
            </p>
            <p>
              My past work includes a mixed-mode solar dryer conference paper
              and presentation, engineering course resources, association
              governance documents, academic formatting, and support for peers'
              reports and presentations.
            </p>
            <p>
              I use tools such as LaTeX, Python document libraries, Pandoc, XML
              editing, Word, PowerPoint, and PDF workflows. Examples containing
              private or institutional information are not displayed here.
            </p>
            <p>
              That interest also shows up in tutoring and knowledge sharing —
              helping students and peers build confidence with programming and
              engineering ideas.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <article className="writing-card surface-card">
            <p className="eyebrow">Notes and Insights</p>
            <h3
              style={{
                margin: '0 0 0.75rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
              }}
            >
              Future article topics
            </h3>
            <p style={{ marginBottom: '1rem' }}>
              No articles have been published here yet. These topics are reserved
              for future notes and insights.
            </p>
            <ul className="item-list">
              {plannedArticles.map((article) => (
                <li key={article.id}>
                  {article.title}{' '}
                  <span className="chip" style={{ marginLeft: '0.35rem' }}>
                    Planned
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
