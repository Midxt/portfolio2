import { Link } from "react-router-dom";
import { eventAttendance, technicalEngagements } from "../../data/engagements";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

export function TechnicalEngagements({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const entries = featuredOnly ? technicalEngagements.slice(0, 3) : technicalEngagements;
  const events = featuredOnly ? eventAttendance.slice(0, 2) : eventAttendance;

  return (
    <Section
      id="engagements"
      eyebrow="Engagements"
      title="Technical work and events attended."
      description="A record of technical investigations and events attended."
    >
      <div className="grid-2">
        {entries.map((entry, index) => (
          <Reveal key={entry.id} delay={index * 0.04}>
            <article className="experience-card surface-card">
              <span className="chip chip--accent">{entry.discipline}</span>
              <h3>{entry.title}</h3>
              <p>{entry.objective}</p>
              <h4>Environment and tools</h4>
              <ul className="tag-list" aria-label={`${entry.title} environment and tools`}>
                {entry.environment.map((item) => <li className="chip" key={item}>{item}</li>)}
              </ul>
              <h4>Investigation</h4>
              <ul className="item-list">
                {entry.activities.map((activity) => <li key={activity}>{activity}</li>)}
              </ul>
              <p><strong>Outcome boundary:</strong> {entry.outcome}</p>
              <span className="chip">{entry.status}</span>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="engagement-events">
        <h2>Events attended</h2>
        <div className="grid-2">
          {events.map((event, index) => (
            <Reveal key={event.id} delay={index * 0.04}>
              <article className="experience-card surface-card">
                <span className="chip chip--accent">Attended</span>
                <h3>{event.name}</h3>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      {featuredOnly ? (
        <div className="projects__more">
          <Link className="btn btn--secondary" to="/engagements">Explore engagements</Link>
        </div>
      ) : null}
    </Section>
  );
}
