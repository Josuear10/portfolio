import { useLanguage } from '../i18n.jsx';

export default function About() {
  const { t, profile } = useLanguage();
  return (
    <section id="sobre-mi" className="card about">
      <h2>{t.about.title} <span className="muted">{t.about.highlight}</span></h2>
      <div>
        {profile.about.filter(Boolean).map((p) => <p key={p}>{p}</p>)}
        {profile.interests?.length > 0 && (
          <ul className="chips interests">
            {profile.interests.map((i) => <li key={i}>{i}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
