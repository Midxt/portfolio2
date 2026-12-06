import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { PhotoCard } from '../ui/PhotoCard';
import { Button } from '../ui/Button';
import { aboutPhotos } from '../../data/photos';

export function About({ withPhotos = false }: { withPhotos?: boolean }) {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Engineering ideas into intelligent systems."
      description="A multidisciplinary Computer Engineering student working across software, hardware, research, design, and technical education."
      headingLevel={withPhotos ? 1 : 2}
    >
      <div className={withPhotos ? 'about-editorial' : 'split'}>
        <div className={withPhotos ? 'about-editorial__row' : undefined}>
          <Reveal>
            <div className="prose">
              <p>
                I&apos;m a 300 Level Computer Engineering student at Summit
                University Offa, in the Kola Balogun College of AI and Digital
                Engineering. I expect to graduate in 2029.
              </p>
              <p>
                My practical work and learning span software engineering,
                embedded systems and IoT, robotics, engineering design, material
                selection, and research.
              </p>
              <p>
                I build and contribute to software and engineering projects,
                investigate technical problems, contribute to research, and
                develop educational content. I aim to explain engineering
                clearly and distinguish implemented work from ongoing
                exploration.
              </p>
              <p>
                My approach connects software with the physical world: I start
                with the problem, understand the constraints, develop or
                investigate a practical response, and communicate the result.
              </p>
              <p>
                I also bring seven years of tutoring experience, using
                structured lessons, presentations, online meetings, and
                practical demonstrations to help learners build confidence.
              </p>
            </div>
          </Reveal>

          {withPhotos ? (
            <PhotoCard photo={aboutPhotos.personal} className="about-editorial__portrait" priority />
          ) : null}
        </div>

        <div className={withPhotos ? 'about-editorial__row about-editorial__row--engineering' : undefined}>
          {withPhotos ? <PhotoCard photo={aboutPhotos.robotics} /> : null}
          <div className={withPhotos ? 'about-editorial__content' : undefined}>
            {withPhotos ? (
              <div className="prose">
                <p className="eyebrow">Engineering in practice</p>
                <h2 className="editorial-title">Connecting software with the physical world.</h2>
                <p>
                  My engineering interests extend to robotics, embedded systems, and
                  intelligent systems. Working with robots gives me a practical way
                  to explore how software, electronics, and physical systems interact.
                </p>
                <p>
                  I also enjoy sharing that exploration with students through
                  demonstrations and practical activities.
                </p>
                <Button to="/tutoring" variant="secondary">Explore my teaching &amp; tutoring</Button>
              </div>
            ) : null}
            <Reveal delay={0.08}>
              <div className="about-visual surface-card">
                <div className="about-visual__panel">
                  <p className="eyebrow">Focus</p>
                  <div className="stat-row">
                    <div className="stat">
                      <strong>Computer Engineering</strong>
                      <span>Academic foundation in systems and technology</span>
                    </div>
                    <div className="stat">
                      <strong>Software &amp; Design</strong>
                      <span>Building interfaces and exploring engineering models</span>
                    </div>
                    <div className="stat">
                      <strong>Teaching &amp; Documentation</strong>
                      <span>Explaining concepts and organising technical information</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
