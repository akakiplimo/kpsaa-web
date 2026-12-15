import { scholarship } from '../content';
import { Stripes } from '../components/Stripes';

export function Scholarship() {
  return (
    <section className="panel panel--red" data-section="about">
      <div className="title-bar title-bar--start">
        <Stripes direction="row" tone="green" className="title-bar__stripes title-bar__stripes--start" />
        <h2 className="title">{scholarship.title}</h2>
      </div>
      <ul className="rail rail--four">
        {scholarship.items.map((item) => (
          <li key={item.title} className="reveal">
            <article className="card card--fog">
              <img
                className="card__photo card__photo--news"
                src={item.photo}
                alt=""
                width={279}
                height={363}
                loading="lazy"
                decoding="async"
              />
              <div className="card__body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
