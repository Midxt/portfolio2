import { Link } from "react-router-dom";
import { researchEntries } from "../../data/research";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

export function TechnicalResearch() {
  return (
    <Section
      id="research"
      eyebrow="Research and experiments"
      title="Questions I’m investigating."
      description="Not every investigation becomes a finished product. This section separates research and technical exploration from completed project claims."
    >
      <div className="grid-2">
        {researchEntries.map((entry, index) => (
          <Reveal key={entry.id} delay={index * 0.035}>
            <article className="experience-card surface-card">
              <span className="chip chip--accent">{entry.status}</span>
              <h3>{entry.title}</h3>
              <p><strong>Research question:</strong> {entry.question}</p>
              <p><strong>Motivation:</strong> {entry.motivation}</p>
              <h4>Investigation</h4>
              <ul className="item-list">
                {entry.approach.map((step) => <li key={step}>{step}</li>)}
              </ul>
              <h4>Tools and references</h4>
              <ul className="tag-list" aria-label={`${entry.title} tools and references`}>
                {entry.tools.map((tool) => <li className="chip" key={tool}>{tool}</li>)}
              </ul>
              <p><strong>Findings boundary:</strong> {entry.findings}</p>
              {entry.relatedProject ? (
                <Link className="btn btn--ghost" to={`/projects/${entry.relatedProject.slug}`}>
                  View related project: {entry.relatedProject.title}
                </Link>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
