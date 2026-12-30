import { useLanguage } from '../i18n.jsx';

export default function Hero() {
  const { t, profile } = useLanguage();
  return (
    <section id="inicio" className="hero">
      <h1 className="hero__title">
        <span>{t.hero.hello} {profile.firstName}.</span>
        <span>
          <span className="muted">{t.hero.iAm}</span>
          {profile.role}
          <span className="muted">{t.hero.in}</span>
        </span>
        <span className="hero__line">
          <span className="accent">{profile.location}.</span>
          <span className="status-dot" aria-hidden="true" />
        </span>
      </h1>
      <div className="hero__cta">
        <a href="#contacto" className="btn btn--dark">{t.hero.cta}</a>
        <p>{profile.intro}</p>
      </div>
    </section>
  );
}
