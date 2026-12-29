import { experience, profile } from '../data/profile.js';
import Constancia from './Constancia.jsx';

export default function Bento() {
  return (
    <section className="bento">
      <div className="card">
        <span className="tag">Mi experiencia</span>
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
        <span className="tag tag--glass">Ahora mismo</span>
        <p className="now">{profile.now}</p>
        {profile.nowTopics?.length > 0 && (
          <ul className="now-topics">
            {profile.nowTopics.map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
