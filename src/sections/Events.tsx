import { events } from '../content';
import { RouteLink } from '../router';
import { Stripes } from '../components/Stripes';

export function Events({ onEnquire }: { onEnquire: (topic: string) => void }) {
  return (
    <section className="panel panel--green" data-route="events" data-section="events">
      <Stripes tone="red" reverse className="gutter-stripes gutter-stripes--events" />
      <div className="split-head">
        <h2 className="title reveal">{events.title}</h2>
        <div className="prose prose--tight">
          {events.body.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      <ul className="rail rail--events">
        {events.items.map((item) => (
          <li key={item.title} className="reveal">
            <RouteLink to="contact" className="card" onClick={() => onEnquire(item.title)}>
              <img
                className="card__photo card__photo--event"
                src={item.photo}
                alt=""
                width={370}
                height={300}
                loading="lazy"
                decoding="async"
              />
              <div className="card__body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="card__cue">{events.cue}</span>
              </div>
            </RouteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
