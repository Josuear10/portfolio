import { useState } from 'react';

const THEMES = [
  {
    id: 'classic',
    name: 'Clásico',
    light: { ink: '#111111', bg: '#FFFFFF', streak: ['#FFC83D', '#FF8A00', '#FF3B30', '#FF2D78', '#A445FF'] },
    dark: { ink: '#F2F2F2', bg: '#0B0B0C', streak: ['#FFC83D', '#FF8A00', '#FF3B30', '#FF2D78', '#A445FF'] },
  },
  {
    id: 'pink',
    name: 'Rosa',
    light: { ink: '#C2185B', bg: '#FFF7FA', streak: ['#FFB3CD', '#FF8AB3', '#F25C93', '#D63A75', '#A61E55'] },
    dark: { ink: '#FF8FB8', bg: '#170D12', streak: ['#FFB3CD', '#FF8AB3', '#F25C93', '#D63A75', '#A61E55'] },
  },
  {
    id: 'ocean',
    name: 'Océano',
    light: { ink: '#1D5FBF', bg: '#F6F9FF', streak: ['#A9D2FF', '#74B3FF', '#3D8EF0', '#1D66D1', '#123F8C'] },
    dark: { ink: '#8DB8FF', bg: '#0B1018', streak: ['#A9D2FF', '#74B3FF', '#3D8EF0', '#1D66D1', '#123F8C'] },
  },
  {
    id: 'sage',
    name: 'Salvia',
    light: { ink: '#2E6B4F', bg: '#F6FAF7', streak: ['#B8E3C8', '#86CFA4', '#4FAE7E', '#2E8A5E', '#1B5E3F'] },
    dark: { ink: '#8FD1B0', bg: '#0C1410', streak: ['#B8E3C8', '#86CFA4', '#4FAE7E', '#2E8A5E', '#1B5E3F'] },
  },
  {
    id: 'lavender',
    name: 'Lavanda',
    light: { ink: '#6A4BC4', bg: '#F9F7FF', streak: ['#D4C6FF', '#B49CFF', '#9070F0', '#6E4BD8', '#4B2C9E'] },
    dark: { ink: '#B9A4FF', bg: '#110E1A', streak: ['#D4C6FF', '#B49CFF', '#9070F0', '#6E4BD8', '#4B2C9E'] },
  },
  {
    id: 'mono',
    name: 'Monocromo',
    light: { ink: '#000000', bg: '#FAFAFA', streak: ['#9E9E9E', '#7A7A7A', '#575757', '#2E2E2E', '#000000'], inactive: '#D4D4D4' },
    dark: { ink: '#FFFFFF', bg: '#000000', streak: ['#8A8A8A', '#A8A8A8', '#C6C6C6', '#E3E3E3', '#FFFFFF'], inactive: '#3A3A3A' },
  },
];

const LEVELS = [
  { label: '1 – 6 días', streak: 3 },
  { label: '7 – 29', streak: 12 },
  { label: '30 – 99', streak: 45 },
  { label: '100 – 364', streak: 150 },
  { label: '365+', streak: 400 },
];

const DAYS = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
const TODAY = 3;

const HABITS = [
  { name: 'Gym', week: [true, false, true, null, null, null, null], note: 2, offset: -1 },
  { name: 'Estudiar', week: [false, true, true, null, null, null, null], reminder: '20:00', offset: 0 },
];

function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [16, 8, 0]
    .map((s) => (n >> s) & 255)
    .map((v) => v / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((acc, c, i) => acc + c * [0.2126, 0.7152, 0.0722][i], 0);
}

function contrasting(hex) {
  const l = luminance(hex);
  const dark = (l + 0.05) / (luminance('#111111') + 0.05);
  const light = (1.05) / (l + 0.05);
  return dark >= light ? '#111111' : '#FFFFFF';
}

function alpha(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

function Flame({ color }) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" className="dp__flame" aria-hidden="true">
      <path fill={color} d="M12 2c.6 3.2-1.2 4.9-2.7 6.5C7.8 10.1 6.5 11.7 6.5 14.3A5.5 5.5 0 0 0 12 20a5.5 5.5 0 0 0 5.5-5.7c0-2.3-1.1-3.9-2.2-5.1-.2 1.4-.9 2.4-1.9 2.9.3-3.6-.4-7.3-1.4-10.1Z" />
    </svg>
  );
}

export default function DotsPlayground() {
  const [themeId, setThemeId] = useState('classic');
  const [dark, setDark] = useState(false);
  const [level, setLevel] = useState(0);
  const [done, setDone] = useState([true, true]);

  const theme = THEMES.find((t) => t.id === themeId);
  const p = theme[dark ? 'dark' : 'light'];
  const inactive = p.inactive ?? '#C7C7CC';
  const surface = alpha(p.ink, 0.06);
  const completed = done.filter(Boolean).length;

  const toggle = (i) => setDone((d) => d.map((v, j) => (j === i ? !v : v)));

  return (
    <div className="dp">
      <div className="dp__controls">
        <div>
          <p className="dp__label">Apariencia</p>
          <div className="dp__segment" role="group" aria-label="Apariencia">
            <button type="button" aria-pressed={!dark} className={!dark ? 'is-on' : ''} onClick={() => setDark(false)}>Claro</button>
            <button type="button" aria-pressed={dark} className={dark ? 'is-on' : ''} onClick={() => setDark(true)}>Oscuro</button>
          </div>
        </div>

        <div>
          <p className="dp__label">Color</p>
          <ul className="dp__themes">
            {THEMES.map((t) => {
              const tp = t[dark ? 'dark' : 'light'];
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    className={`dp__theme${t.id === themeId ? ' is-on' : ''}`}
                    onClick={() => setThemeId(t.id)}
                    aria-pressed={t.id === themeId}
                  >
                    <span className="dp__swatch" style={{ background: t.light.ink }} />
                    <span className="dp__theme-name">{t.name}</span>
                    <span className="dp__scale" aria-hidden="true">
                      {tp.streak.map((c) => <i key={c} style={{ background: c }} />)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="dp__label">Días de racha</p>
          <div className="dp__levels" role="group" aria-label="Días de racha">
            {LEVELS.map((l, i) => (
              <button
                key={l.label}
                type="button"
                className={i === level ? 'is-on' : ''}
                aria-pressed={i === level}
                onClick={() => setLevel(i)}
              >
                <i style={{ background: p.streak[i] }} />
                {l.label}
              </button>
            ))}
          </div>
          <p className="dp__hint">Los dots cambian de color mientras más larga es tu racha. Toca el check de un hábito para marcarlo.</p>
        </div>
      </div>

      <div className="dp__stage">
        <div className="dp__phone" style={{ background: p.bg, color: dark ? '#FFFFFF' : '#000000' }}>
          <div className="dp__status" aria-hidden="true">
            <span>9:41</span>
            <span className="dp__island" />
            <span className="dp__battery" />
          </div>

          <div className="dp__top">
            <span className="dp__icon-btn" style={{ background: surface, color: p.ink }} aria-hidden="true">
              <svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M3.5 9.5h17M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" /></svg>
            </span>
            <span className="dp__icon-btn dp__icon-btn--ink" style={{ background: p.ink, color: p.bg }} aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </div>

          <p className="dp__title">Dots</p>
          <p className="dp__date">Miércoles, 2 de diciembre</p>

          <div className="dp__card dp__summary" style={{ background: surface }}>
            <div className="dp__summary-row">
              <strong>{completed} de 2 completados</strong>
              <span>{completed === 2 ? '¡Día perfecto!' : `Faltan ${2 - completed}`}</span>
            </div>
            <div className="dp__bar" style={{ background: alpha(p.ink, 0.1) }}>
              <span style={{ width: `${(completed / 2) * 100}%`, background: p.ink }} />
            </div>
          </div>

          {HABITS.map((h, i) => {
            const base = LEVELS[level].streak + h.offset;
            const streak = done[i] ? base : base - 1;
            const fill = p.streak[level];
            const check = contrasting(fill);
            const week = [...h.week];
            week[TODAY] = done[i];
            return (
              <div key={h.name} className="dp__card dp__habit" style={{ background: surface }}>
                <div className="dp__habit-head">
                  <div>
                    <strong className="dp__habit-name">{h.name}</strong>
                    <span className="dp__habit-meta">
                      <Flame color={done[i] ? fill : inactive} />
                      <span>{streak} {streak === 1 ? 'día' : 'días'} de racha</span>
                      {h.reminder && (
                        <>
                          <svg viewBox="0 0 24 24" width="13" height="13" className="dp__bell" aria-hidden="true"><path d="M12 2.5a6 6 0 0 0-6 6v3.6L4 16.5h16l-2-4.4V8.5a6 6 0 0 0-6-6Zm-2.6 15.5a2.6 2.6 0 0 0 5.2 0Z" /></svg>
                          <span>{h.reminder}</span>
                        </>
                      )}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="dp__check"
                    onClick={() => toggle(i)}
                    aria-pressed={done[i]}
                    aria-label={`Marcar ${h.name} como ${done[i] ? 'pendiente' : 'completado'}`}
                    style={done[i] ? { background: fill, color: check } : { boxShadow: `inset 0 0 0 2.5px ${p.ink}`, color: 'transparent' }}
                  >
                    <svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg>
                  </button>
                </div>
                <div className="dp__week">
                  {DAYS.map((d, j) => {
                    const filled = week[j] === true;
                    const future = j > TODAY;
                    const style = filled
                      ? { background: fill }
                      : { boxShadow: `inset 0 0 0 1.5px ${alpha(p.ink, future ? 0.15 : 1)}` };
                    return (
                      <div key={d + j} className="dp__day">
                        <span className="dp__day-label">{d}</span>
                        <span className="dp__dot" style={style} />
                        <span className="dp__note" style={{ opacity: h.note === j ? 0.6 : 0 }} />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
