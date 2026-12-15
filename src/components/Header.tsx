import { useEffect, useRef, useState } from 'react';
import { routes, site } from '../content';
import { RouteLink, useRouter } from '../router';
import { Logo } from './Logo';
import { Stripes } from './Stripes';

export function Header() {
  const { active } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => menu.current?.close();

  return (
    <header className="site-header" data-scrolled={scrolled ? '' : undefined}>
      <div className="site-header__inner">
        <RouteLink to="home" className="brand" aria-label={`${site.name} – home`}>
          <Logo />
          {site.shortName}
        </RouteLink>

        <nav className="nav" aria-label="Primary">
          <ul>
            {routes.map((route) => (
              <li key={route.id}>
                <RouteLink to={route.id} aria-current={active === route.id ? 'page' : undefined}>
                  {route.label}
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-haspopup="dialog"
          aria-label="Open menu"
          onClick={() => menu.current?.showModal()}
        >
          <span aria-hidden="true" />
        </button>
      </div>

      {/* Phone / tablet menu: a native modal dialog gives focus trapping and Esc for free. */}
      <dialog ref={menu} className="menu" aria-label="Menu">
        <Stripes tone="red" className="menu__stripes" />
        <div className="menu__top">
          <span className="brand">
            <Logo />
            {site.shortName}
          </span>
          <button type="button" className="menu__close" aria-label="Close menu" onClick={closeMenu}>
            <span aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Menu">
          <ul className="menu__links">
            {routes.map((route) => (
              <li key={route.id}>
                <RouteLink
                  to={route.id}
                  aria-current={active === route.id ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  {route.label}
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>
        <p className="menu__foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </dialog>
    </header>
  );
}
