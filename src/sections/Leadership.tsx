import { leadership } from '../content';
import { Stripes } from '../components/Stripes';

export function Leadership() {
  return (
    <section className="panel panel--green" data-section="about">
      <div className="title-bar">
        <h2 className="title">{leadership.title}</h2>
        <Stripes direction="row" tone="red" className="title-bar__stripes title-bar__stripes--end" />
      </div>
      <p className="lead">{leadership.lead}</p>
      <ul className="leaders">
        {leadership.people.map((person) => (
          <li key={person.role} className="leader reveal">
            <div className="leader__photo">
              <img
                src={person.photo}
                alt={`${person.name}, ${person.role}`}
                width={241}
                height={213}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="leader__body">
              <h3 className="leader__role">{person.role}</h3>
              <p className="leader__name">{person.name}</p>
              <p className="leader__bio">{person.bio}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
