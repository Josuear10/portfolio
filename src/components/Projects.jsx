import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n.jsx';

export function Shot({ project, tall = false }) {
  const { t } = useLanguage();
  return (
    <div className={`shot${tall ? ' shot--tall' : ''}${project.imageStyle === 'phone' ? ' shot--phone' : ''}`} style={{ background: project.tint }}>
      {project.image && <img src={project.image} alt={t.projects.shot(project.name)} />}
    </div>
  );
}

export default function Projects() {
  const { t, projects } = useLanguage();
  return (
    <section id="proyectos" className="section">
      <div className="section__head">
        <h2>{t.projects.title} <span className="muted">{t.projects.highlight}</span></h2>
        <p>{t.projects.areas}</p>
      </div>
      <div className="projects">
        {projects.map((p) => (
          <article key={p.slug} className="card project">
            <div className="project__media">
              <span className="tag tag--float">{p.kind}</span>
              <Shot project={p} />
            </div>
            <div className="project__body">
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <ul className="chips">
                {p.tech.map((name) => <li key={name}>{name}</li>)}
              </ul>
              <div className="project__links">
                <Link to={`/proyectos/${p.slug}`} className="link-accent">{t.projects.caseStudy}</Link>
                {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">{t.projects.repo}</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
