const USERNAME = 'Josuear10';
const TOTAL_DAYS = 45;
const TIME_ZONE = 'America/Guatemala';

function attr(tag, name) {
  return tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
}

// Extrae fecha, nivel (0-4) y cantidad de cada celda del calendario público de GitHub.
export function parseContributions(html) {
  const counts = new Map();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)</g)) {
    counts.set(id, Number(text.trim().match(/^([\d,]+) contribution/)?.[1].replace(/,/g, '') ?? 0));
  }
  return [...html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)]
    .map(([tag]) => ({
      date: attr(tag, 'data-date'),
      level: Number(attr(tag, 'data-level') ?? 0),
      count: counts.get(attr(tag, 'id')) ?? 0,
    }))
    .filter((day) => day.date)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  try {
    const response = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`GitHub respondió ${response.status}`);

    // El calendario puede incluir el día siguiente según la zona horaria del servidor.
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date());
    const days = parseContributions(await response.text())
      .filter((day) => day.date <= today)
      .slice(-TOTAL_DAYS);
    if (days.length < TOTAL_DAYS) throw new Error('Calendario de GitHub con formato inesperado');

    // Caché de una hora en la CDN de Vercel.
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.statusCode = 200;
    res.end(JSON.stringify({ days }));
  } catch (error) {
    console.error('[contributions]', error);
    res.setHeader('Cache-Control', 'no-store');
    res.statusCode = 502;
    res.end(JSON.stringify({ error: 'No se pudieron obtener las contribuciones' }));
  }
}
