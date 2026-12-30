import { LANGUAGES, useLanguage } from '../i18n.jsx';

export default function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div className="lang" role="group" aria-label={t.language}>
      {LANGUAGES.map(({ id, name }) => (
        <button
          key={id}
          type="button"
          lang={id}
          className={id === lang ? 'is-on' : ''}
          aria-pressed={id === lang}
          aria-label={name}
          title={name}
          onClick={() => setLang(id)}
        >
          {id.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
