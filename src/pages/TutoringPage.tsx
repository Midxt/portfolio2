import { Button } from '../components/ui/Button';
import { PhotoCard } from '../components/ui/PhotoCard';
import { Section } from '../components/ui/Section';
import { experienceItems } from '../data/experience';
import { tutoringPhotos } from '../data/photos';

const teaching = experienceItems.find((item) => item.id === 'tutoring');

export function TutoringPage() {
  return (
    <>
      <Section
        id="tutoring"
        eyebrow="Tutoring & mentorship"
        title="Seven years of tutoring and technical education."
        description="Helping learners connect academic ideas with practical understanding through teaching and educational content development."
        headingLevel={1}
      >
        <div className="split">
          <div className="prose">
            <h2 className="editorial-title">Teaching and knowledge sharing.</h2>
            <p>{teaching?.summary}</p>
            <p>
              My approach centres on lesson preparation, clear explanations,
              student engagement, and practical exploration. I have taught
              through presentations, online meetings, messaging platforms, and
              hands-on demonstrations.
            </p>
          </div>
          <article className="about-visual surface-card">
            <h2 className="editorial-title">Subjects and technical skills</h2>
            <ul className="tag-list" aria-label="Tutoring subjects and skills">
              {teaching?.highlights.map((subject) => (
                <li className="chip" key={subject}>{subject}</li>
              ))}
            </ul>
          </article>
        </div>
      </Section>

      <Section
        id="teaching-in-practice"
        eyebrow="From the classroom to practical exploration"
        title="Teaching & Robotics in Practice"
        description="Moments from classroom teaching, robotics demonstrations, and practical mentorship."
        className="teaching-gallery-section"
      >
        <div className="photo-gallery">
          {tutoringPhotos.map((photo) => <PhotoCard key={photo.src} photo={photo} />)}
        </div>
      </Section>

      <Section
        id="tutoring-contact"
        eyebrow="Let’s learn together"
        title="Start a conversation about learning."
        description="Get in touch to discuss tutoring, technical learning, or a robotics demonstration."
      >
        <div className="tutoring-actions">
          <Button to="/contact" variant="primary">Discuss tutoring</Button>
          <Button to="/about" variant="secondary">More about me</Button>
        </div>
      </Section>
    </>
  );
}
