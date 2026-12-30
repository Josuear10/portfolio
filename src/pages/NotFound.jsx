import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n.jsx';
import Nav from '../components/Nav.jsx';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="container">
      <Nav />
      <main className="notfound">
        <h1>{t.notFound.title}</h1>
        <Link to="/" className="btn btn--dark">{t.notFound.back}</Link>
      </main>
    </div>
  );
}
