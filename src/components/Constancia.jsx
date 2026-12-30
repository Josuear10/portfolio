import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n.jsx';

const TOTAL_DAYS = 45;
const emptyDays = Array.from({ length: TOTAL_DAYS }, () => ({ level: 0 }));

// La hora fija evita que la zona horaria desplace la fecha mostrada.
const formatDate = (date, locale) =>
  new Date(`${date}T12:00:00`).toLocaleDateString(locale, { day: 'numeric', month: 'long' });

export default function Constancia() {
  const { t } = useLanguage();
  const [days, setDays] = useState(emptyDays);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/contributions', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setDays(data.days))
      .catch((error) => {
        // Ante un fallo se conservan los puntos vacíos.
        if (!controller.signal.aborted) console.error(error);
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="card">
      <span className="tag">{t.contributions.title}</span>
      <div
        className="dots"
        role="img"
        aria-label={t.contributions.label(TOTAL_DAYS)}
      >
        {days.map((day, i) => (
          <span
            key={day.date ?? i}
            className={`dot dot--l${day.level}`}
            title={day.date && `${t.contributions.count(day.count)} · ${formatDate(day.date, t.contributions.locale)}`}
          />
        ))}
      </div>
    </div>
  );
}
