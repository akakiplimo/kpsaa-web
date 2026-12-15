import { news } from '../content';
import { Stripes } from '../components/Stripes';

export function News() {
  return (
    <section className="panel panel--red" data-route="news" data-section="news">
      <div className="title-bar title-bar--start">
        <Stripes direction="row" tone="green" className="title-bar__stripes title-bar__stripes--start" />
        <h2 className="title">{news.title}</h2>
      </div>
      <ul className="rail rail--four">
        {news.items.map((item) => (
          <li key={item.title} className="reveal">
            <article className="card card--fog">
              <img
                className="card__photo card__photo--news"
                src={item.photo}
                alt=""
                width={280}
                height={382}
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
