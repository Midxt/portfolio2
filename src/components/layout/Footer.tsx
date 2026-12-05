import { Link } from 'react-router-dom';
import { contactInfo } from '../../data/contact';
import { footerLinks, siteMeta } from '../../data/site';
import { whatsappLink } from '../../lib/utils';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>{siteMeta.name}</h3>
          <p>
            Computer Engineering student and technology enthusiast focused on
            useful software, engineering systems, and practical problem-solving.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            {footerLinks.map((link) => (
              <Link key={link.href} to={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3>Connect</h3>
          <div className="footer-social">
            <a href={`mailto:${contactInfo.email}`}>Email</a>
            <a
              href={whatsappLink(contactInfo.whatsapp, 'Hello Muhammed, I found your portfolio.')}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a href={contactInfo.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={contactInfo.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        © {currentYear} {siteMeta.name}. Built with purpose.
      </div>
    </footer>
  );
}
