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
      title="A little about me."
      description="A Computer Engineering student focused on useful technology, clear thinking, and practical implementation."
      headingLevel={withPhotos ? 1 : 2}
    >
      <div className={withPhotos ? 'about-editorial' : 'split'}>
        <div className={withPhotos ? 'about-editorial__row' : undefined}>
          <Reveal>
            <div className="prose">
              <p>
                I&apos;m a Computer Engineering student at Summit University,
                Offa, with a strong interest in building technology and
                understanding how systems work.
              </p>
              <p>
                My interests span software development, embedded systems,
                microcontroller programming, and engineering design.
              </p>
              <p>
                I enjoy learning new technologies, exploring technical problems,
                developing practical solutions, and documenting what I learn
                along the way.
              </p>
              <p>
                I also have experience in teaching and technical knowledge
                sharing, which has strengthened my ability to communicate
                complex ideas in an understandable way.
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
