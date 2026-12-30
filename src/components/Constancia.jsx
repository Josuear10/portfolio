import { useEffect, useState } from 'react';

const TOTAL_DAYS = 45;
const emptyDays = Array.from({ length: TOTAL_DAYS }, () => ({ level: 0 }));

const plural = (n) => `${n} ${n === 1 ? 'contribución' : 'contribuciones'}`;

// La hora fija evita que la zona horaria desplace la fecha mostrada.
const formatDate = (date) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('es-GT', { day: 'numeric', month: 'long' });

export default function Constancia() {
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
      <span className="tag">Contribuciones</span>
      <div
        className="dots"
        role="img"
        aria-label={`Contribuciones en GitHub de los últimos ${TOTAL_DAYS} días`}
      >
        {days.map((day, i) => (
          <span
            key={day.date ?? i}
            className={`dot dot--l${day.level}`}
            title={day.date && `${plural(day.count)} · ${formatDate(day.date)}`}
          />
        ))}
      </div>
    </div>
  );
}
