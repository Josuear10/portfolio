import { useLanguage } from '../i18n.jsx';
import Constancia from './Constancia.jsx';

export default function Bento() {
  const { t, profile, experience } = useLanguage();
  return (
    <section className="bento">
      <div className="card">
        <span className="tag">{t.bento.experience}</span>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.title + e.meta} className={e.current ? 'is-current' : ''}>
              <strong>{e.title}</strong>
              <span>{e.meta}</span>
            </li>
          ))}
        </ol>
      </div>

      <Constancia />

      <div className="card card--accent">
        <span className="tag tag--glass">{t.bento.now}</span>
        <p className="now">{profile.now}</p>
        {profile.nowTopics?.length > 0 && (
          <ul className="now-topics">
            {profile.nowTopics.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
