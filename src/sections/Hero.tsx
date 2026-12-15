import { images, site } from '../content';
import { Logo } from '../components/Logo';
import { Stripes } from '../components/Stripes';

export function Hero() {
  return (
    <section className="hero" data-route="home" data-section="home">
      <img
        className="hero__bg"
        src={images.hero}
        alt=""
        width={1366}
        height={768}
        fetchPriority="high"
      />
      <Stripes tone="red" className="column" />
      <Logo className="hero__logo" />
      <div className="hero__content">
        <h1 className="hero__title">{site.name}</h1>
      </div>
    </section>
  );
}
