import { createContext, useContext, useEffect, useState } from 'react';
import * as profileEs from './data/profile.js';
import * as profileEn from './data/profile.en.js';
import { projects as projectsEs } from './data/projects.js';
import { projects as projectsEn } from './data/projects.en.js';
import { ui } from './data/ui.js';

const STORAGE_KEY = 'lang';

const content = {
  es: { t: ui.es, profile: profileEs.profile, experience: profileEs.experience, projects: projectsEs },
  en: { t: ui.en, profile: profileEn.profile, experience: profileEn.experience, projects: projectsEn },
};

export const LANGUAGES = [
  { id: 'es', name: 'Español' },
  { id: 'en', name: 'English' },
];

// El almacenamiento puede estar bloqueado por el navegador; en ese caso se usa español.
function readSavedLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readSavedLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Sin almacenamiento, la elección dura solo la visita actual.
    }
  }, [lang]);

  return <LanguageContext value={{ lang, setLang, ...content[lang] }}>{children}</LanguageContext>;
}

export const useLanguage = () => useContext(LanguageContext);
