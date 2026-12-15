import { giveBack } from '../content';
import { RouteLink } from '../router';
import { Stripes } from '../components/Stripes';

export function GiveBack({ onEnquire }: { onEnquire: (topic: string) => void }) {
  return (
    <section
      className="panel panel--red give"
      data-route="get-involved"
      data-section="get-involved"
    >
      <Stripes tone="green" className="gutter-stripes gutter-stripes--give" />
      <div className="give__intro">
        <h2 className="title title--airy reveal">{giveBack.title}</h2>
        <span className="dash dash--short" aria-hidden="true" />
        <p className="prose">{giveBack.body}</p>
        <span className="dash dash--short" aria-hidden="true" />
        <p className="prose">{giveBack.hint}</p>
      </div>
      <ul className="options">
        {giveBack.options.map((option) => (
          <li key={option.text} className="reveal">
            <RouteLink to="contact" className="option" onClick={() => onEnquire(option.text)}>
              <img src={option.icon} alt="" width={87} height={85} loading="lazy" decoding="async" />
              <span>{option.text}</span>
            </RouteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
