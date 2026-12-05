'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';
import subpage from './Subpage.module.css';
import base from './ProyectoPage.module.css';
import styles from './AppsShowcase.module.css';

// The "Apps para Windows" case: one selector for the apps and, below it, the
// full story of the chosen one (video, screens on a monitor mockup, details).
// The app is kept in the URL hash (#pegalo) so each one can be linked to.
export default function AppsShowcase({ project, accent }) {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const t = (key) => translations[language]?.[key] || translations['es']?.[key] || key;
  const { apps } = project;
  const [active, setActive] = useState(0);
  const [shot, setShot] = useState(0);

  useEffect(() => {
    const fromHash = () => {
      const idx = apps.findIndex((a) => a.id === window.location.hash.slice(1));
      if (idx >= 0) {
        setActive(idx);
        setShot(0);
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [apps]);

  const select = (i) => {
    setActive(i);
    setShot(0);
    try {
      window.history.replaceState(null, '', `#${apps[i].id}`);
    } catch (e) { /* the hash is only a convenience */ }
  };

  const app = apps[active];
  const media = [
    ...(app.video ? [{ type: 'video', ...app.video }] : []),
    ...app.shots.map((s) => ({ type: 'image', ...s })),
  ];
  const item = media[Math.min(shot, media.length - 1)];

  return (
    <>
      <div className={styles.intro}>
        <p className={base.description}>{project.description}</p>
        <ul className={base.results}>
          {project.highlights.map((h) => (
            <li key={h.label}>
              <strong style={{ color: accent }}>{h.value}</strong>
              <span>{h.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.picker} role="tablist" aria-label={isEs ? 'Apps' : 'Apps'}>
        {apps.map((a, i) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            id={`app-tab-${a.id}`}
            aria-selected={i === active}
            aria-controls="app-panel"
            className={`${styles.pick} ${i === active ? styles.pickActive : ''}`}
            style={i === active ? { borderColor: accent } : undefined}
            onClick={() => select(i)}
          >
            <img className={styles.pickIcon} src={a.icon} alt="" width="48" height="48" />
            <span className={styles.pickText}>
              <span className={styles.pickName}>{a.name}</span>
              <span className={styles.pickSummary}>{a.summary}</span>
              <span className={`${styles.chip} ${a.published ? styles.chipLive : ''}`}>
                {a.published && <span aria-hidden="true">✓ </span>}
                {a.status}
              </span>
            </span>
          </button>
        ))}
      </div>

      <div id="app-panel" role="tabpanel" aria-labelledby={`app-tab-${app.id}`} className={styles.panel}>
        <div className={styles.stage}>
          <div className={styles.gallery}>
            <div className={styles.device} style={{ '--wall-a': app.theme[0], '--wall-b': app.theme[1] }}>
              <div className={styles.bezel}>
                <span className={styles.cam} aria-hidden="true" />
                <motion.div
                  key={`${app.id}-${shot}`}
                  className={styles.screen}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35 }}
                >
                  {item.type === 'video' ? (
                    <video
                      className={styles.video}
                      src={item.src}
                      poster={item.poster}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={item.caption || app.name}
                    />
                  ) : (
                    <img className={styles.win} src={item.src} alt={item.caption || app.name} />
                  )}
                </motion.div>
              </div>
              <span className={styles.neck} aria-hidden="true" />
              <span className={styles.foot} aria-hidden="true" />
            </div>
            {item.caption && <p className={base.caption}>{item.caption}</p>}
            {media.length > 1 && (
              <div className={base.thumbs} role="group" aria-label={isEs ? 'Video y pantallas de la app' : 'App video and screens'}>
                {media.map((m, i) => (
                  <button
                    key={m.src}
                    type="button"
                    aria-pressed={i === shot}
                    aria-label={m.type === 'video' ? (isEs ? 'Ver el video' : 'Watch the video') : m.caption}
                    className={`${base.thumb} ${i === shot ? base.thumbActive : ''}`}
                    style={i === shot ? { borderColor: accent } : undefined}
                    onClick={() => setShot(i)}
                  >
                    <img src={m.type === 'video' ? m.poster : m.src} alt="" loading="lazy" />
                    {m.type === 'video' && <span className={base.play} aria-hidden="true">▶</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={base.info}>
            <div className={styles.head}>
              <span className={`${styles.chip} ${app.published ? styles.chipLive : ''}`}>
                {app.published && <span aria-hidden="true">✓ </span>}
                {app.status}
              </span>
              <h2 className={styles.name}>{app.name}</h2>
              <p className={styles.kind}>{app.kind}</p>
            </div>
            <p className={base.description}>{app.description}</p>

            <ul className={base.results}>
              {app.highlights.map((h) => (
                <li key={h.label}>
                  <strong className={styles.stat} style={{ color: accent }}>{h.value}</strong>
                  <span>{h.label}</span>
                </li>
              ))}
            </ul>

            {app.links && (
              <div className={base.links}>
                {app.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={l.primary ? 'btn-neon' : 'btn-outline'}
                  >
                    {l.label} →
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={base.more}>
          <section>
            <h2 className={base.h2}>{isEs ? `${app.name}: qué hace` : `${app.name}: what it does`}</h2>
            <ul className={subpage.bullets}>
              {app.details.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className={base.h2}>{t('tecnologias')}</h2>
            <div className={base.tags}>
              {app.technologies.map((tag, i) => (
                <span key={i} className={base.tag}>{tag}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
