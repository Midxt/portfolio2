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
      description="A Computer Engineering student working across software, physical systems, engineering design, and technical communication."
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
                My work and learning span software engineering, embedded
                systems and IoT, robotics exploration, engineering materials,
                mechanical design, and technical research.
              </p>
              <p>
                I contribute to software and engineering projects, investigate
                technical problems, prepare structured documents, and create
                learning resources. I aim to make complex systems easier to
                understand while being clear about what is still in progress.
              </p>
              <p>
                My engineering approach connects software with the physical
                world: understand the problem, organise the evidence, build or
                investigate a practical response, and explain the result
                clearly.
              </p>
              <p>
                I am continuing to deepen my software, systems, and research
                practice through project work, academic collaboration,
                technical troubleshooting, and teaching.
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
