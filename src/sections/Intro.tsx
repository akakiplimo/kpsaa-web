import { Fragment } from 'react';
import { images, intro } from '../content';
import { Stripes } from '../components/Stripes';

export function Intro() {
  return (
    <section className="intro panel--red" data-route="about" data-section="about">
      <div className="intro__text">
        <Stripes tone="green" long={false} className="column column--tail" />
        <h2 className="title reveal">{intro.title}</h2>
        {intro.blocks.map((paragraphs, index) => (
          <Fragment key={index}>
            <span className="dash" aria-hidden="true" />
            <div className="prose reveal">
              {paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
      <img
        className="intro__photo"
        src={images.group}
        alt="Alumni, teachers and pupils gathered outside a Kagongo Primary School classroom block"
        width={640}
        height={768}
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}
