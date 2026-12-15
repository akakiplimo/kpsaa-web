import { contact, images, site } from '../content';
import { Logo } from '../components/Logo';
import { Stripes } from '../components/Stripes';

export function ContactDetails() {
  return (
    <footer className="details panel--red" data-section="contact">
      <img
        className="details__bg"
        src={images.footer}
        alt=""
        width={1366}
        height={768}
        loading="lazy"
        decoding="async"
      />
      <Stripes tone="green" reverse className="column column--details" />
      <div className="details__content">
        <div className="rule-title">
          <h2 className="title">{contact.detailsTitle}</h2>
          <span className="rule" aria-hidden="true" />
        </div>

        <div className="details__grid">
          <div>
            <h3>Main office</h3>
            <address>
              {site.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}>{site.phone}</a>
            </address>
            <h3 className="details__email">Email us</h3>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>

          <div>
            <h3>Social media</h3>
            <ul className="socials">
              {site.socials.map((social) => {
                const label = (
                  <>
                    <img src={social.icon} alt={social.name} width={44} height={44} loading="lazy" />
                    <span>{social.handle}</span>
                  </>
                );
                return (
                  <li key={social.name}>
                    {social.href ? (
                      <a href={social.href} target="_blank" rel="noreferrer">
                        {label}
                      </a>
                    ) : (
                      <span className="socials__item">{label}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="details__foot">
          <Logo alt={`${site.name} logo`} />
          <p>
            <strong>{site.name}</strong>
            <span className="fineprint">© {new Date().getFullYear()} All rights reserved</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
