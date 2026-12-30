import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n.jsx';
import LanguageSwitch from './LanguageSwitch.jsx';

export default function Nav({ back = false }) {
  const { t, profile } = useLanguage();
  return (
    <nav className="nav">
      <div className="nav__left">
        {back ? (
          <Link to="/#proyectos" className="nav__back">{t.nav.back}</Link>
        ) : (
          <>
            <Link to="/" className="logo">
              {profile.name}
              <span className="logo__dot" />
            </Link>
            <a href={`mailto:${profile.email}`} className="nav__email">{profile.email}</a>
          </>
        )}
      </div>
      {back ? (
        <Link to="/" className="logo">
          {profile.name}
          <span className="logo__dot" />
        </Link>
      ) : (
        <div className="nav__right">
          <div className="nav__pill">
            <Link to="/#proyectos">{t.nav.projects}</Link>
            <Link to="/#sobre-mi">{t.nav.about}</Link>
            <Link to="/#contacto" className="is-dark">{t.nav.contact}</Link>
          </div>
          <LanguageSwitch />
        </div>
      )}
    </nav>
  );
}
