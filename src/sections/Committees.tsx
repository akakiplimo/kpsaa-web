import { committees } from '../content';
import { RouteLink } from '../router';
import { Stripes } from '../components/Stripes';

export function Committees({ onEnquire }: { onEnquire: (topic: string) => void }) {
  return (
    <section className="panel panel--red" data-section="about">
      <div className="title-bar">
        <h2 className="title">{committees.title}</h2>
        <Stripes direction="row" tone="green" className="title-bar__stripes title-bar__stripes--end" />
      </div>
      <p className="lead">{committees.lead}</p>
      <ul className="rail rail--four">
        {committees.items.map((item) => (
          <li key={item.title} className="reveal">
            <RouteLink to="contact" className="committee" onClick={() => onEnquire(item.title)}>
              <h3>{item.title}</h3>
              <div className="committee__body">
                {item.photo ? (
                  <img
                    className="committee__photo"
                    src={item.photo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span aria-hidden="true" />
                )}
                <div>
                  <p>{item.text}</p>
                  <span className="card__cue">{committees.cue}</span>
                </div>
              </div>
            </RouteLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
