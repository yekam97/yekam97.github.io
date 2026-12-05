'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/lib/translations';
import subpage from './Subpage.module.css';
import base from './ProyectoPage.module.css';
import styles from './Showcase.module.css';

// A project made of several pieces (apps, platforms, spaces, brands): one
// selector and, below it, the full story of the chosen piece. Each piece picks
// the mockup that suits it: 'monitor' (desktop apps), 'browser' (websites),
// 'phone' (mobile apps) or 'frame' (boards and presentations, shown uncropped).
// The piece is kept in the URL hash (#nexora) so each one can be linked to.
export default function Showcase({ project, accent }) {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const t = (key) => translations[language]?.[key] || translations['es']?.[key] || key;
  const { items } = project;
  const [active, setActive] = useState(0);
  const [shot, setShot] = useState(0);

  useEffect(() => {
    const fromHash = () => {
      const idx = items.findIndex((a) => a.id === window.location.hash.slice(1));
      if (idx >= 0) {
        setActive(idx);
        setShot(0);
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [items]);

  const select = (i) => {
    setActive(i);
    setShot(0);
    try {
      window.history.replaceState(null, '', `#${items[i].id}`);
    } catch (e) { /* the hash is only a convenience */ }
  };

  const piece = items[active];
  const device = piece.device || 'frame';
  const media = [
    ...(piece.video ? [{ type: 'video', ...piece.video }] : []),
    ...(piece.shots || []).map((s) => ({ type: 'image', ...s })),
  ];
  const current = media[Math.min(shot, media.length - 1)];
  const details = piece.details;
  const tags = piece.technologies || project.technologies;
  const cols = items.length === 4 ? 4 : items.length <= 3 ? items.length : 3;

  const video = current.type === 'video' && (
    <video
      className={styles.video}
      src={current.src}
      poster={current.poster}
      controls
      playsInline
      preload="metadata"
      aria-label={current.caption || piece.name}
    />
  );
  const image = current.type === 'image' && (
    <img className={styles[`img_${device}`]} src={current.src} alt={current.caption || piece.name} />
  );

  // the media, wrapped in the mockup the piece asked for
  let stage;
  if (device === 'monitor') {
    stage = (
      <div className={styles.device} style={{ '--wall-a': piece.theme[0], '--wall-b': piece.theme[1] }}>
        <div className={styles.bezel}>
          <span className={styles.cam} aria-hidden="true" />
          <motion.div key={`${piece.id}-${shot}`} className={styles.screen} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            {video}{image}
          </motion.div>
        </div>
        <span className={styles.neck} aria-hidden="true" />
        <span className={styles.foot} aria-hidden="true" />
      </div>
    );
  } else if (device === 'browser') {
    stage = (
      <div className={styles.wall} style={{ '--wall-a': piece.theme[0], '--wall-b': piece.theme[1] }}>
        <div className={styles.browser}>
          <div className={styles.chrome} aria-hidden="true">
            <span /><span /><span />
            <em>{piece.url || piece.name}</em>
          </div>
          <motion.div key={`${piece.id}-${shot}`} className={styles.bscreen} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            {video}{image}
          </motion.div>
        </div>
      </div>
    );
  } else if (device === 'phone') {
    stage = (
      <div className={`${styles.wall} ${styles.wallPhone}`} style={{ '--wall-a': piece.theme[0], '--wall-b': piece.theme[1] }}>
        <div className={styles.phone}>
          <span className={styles.notch} aria-hidden="true" />
          <motion.div key={`${piece.id}-${shot}`} className={styles.pscreen} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            {video}{image}
          </motion.div>
        </div>
      </div>
    );
  } else {
    stage = (
      <motion.div key={`${piece.id}-${shot}`} className={styles.frame} initial={{ opacity: 0.4, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}>
        {video}{image}
      </motion.div>
    );
  }

  return (
    <>
      <div className={`${styles.intro} ${project.highlights ? '' : styles.introSolo}`}>
        <div className={styles.introText}>
          <p className={base.description}>{project.description}</p>
          {project.links && (
            <div className={base.links}>
              {project.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={l.primary ? 'btn-neon' : 'btn-outline'}>
                  {l.label} →
                </a>
              ))}
            </div>
          )}
        </div>
        {project.highlights && (
          <ul className={base.results}>
            {project.highlights.map((h) => (
              <li key={h.label}>
                <strong style={{ color: accent }}>{h.value}</strong>
                <span>{h.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.picker} style={{ '--cols': cols }} role="tablist" aria-label={project.pickerLabel}>
        {items.map((a, i) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            id={`piece-tab-${a.id}`}
            aria-selected={i === active}
            aria-controls="piece-panel"
            className={`${styles.pick} ${a.cover && !a.icon ? styles.pickCover : ''} ${i === active ? styles.pickActive : ''}`}
            style={i === active ? { borderColor: accent } : undefined}
            onClick={() => select(i)}
          >
            {a.icon && <img className={styles.pickIcon} src={a.icon} alt="" width="48" height="48" />}
            {!a.icon && a.cover && <img className={styles.cover} src={a.cover} alt="" loading="lazy" />}
            <span className={styles.pickText}>
              <span className={styles.pickName}>{a.name}</span>
              <span className={styles.pickSummary}>{a.summary}</span>
              {a.status && (
                <span className={`${styles.chip} ${a.published ? styles.chipLive : ''}`}>
                  {a.published && <span aria-hidden="true">✓ </span>}
                  {a.status}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>

      <div id="piece-panel" role="tabpanel" aria-labelledby={`piece-tab-${piece.id}`} className={styles.panel}>
        <div className={styles.stageGrid}>
          <div className={styles.gallery}>
            {stage}
            {current.caption && <p className={base.caption}>{current.caption}</p>}
            {media.length > 1 && (
              <div className={base.thumbs} role="group" aria-label={isEs ? 'Video e imágenes' : 'Video and images'}>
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
              {piece.status && (
                <span className={`${styles.chip} ${piece.published ? styles.chipLive : ''}`}>
                  {piece.published && <span aria-hidden="true">✓ </span>}
                  {piece.status}
                </span>
              )}
              <h2 className={styles.name}>{piece.name}</h2>
              <p className={styles.kind}>{piece.kind}</p>
            </div>
            <p className={base.description}>{piece.description}</p>

            {piece.highlights && (
              <ul className={base.results}>
                {piece.highlights.map((h) => (
                  <li key={h.label}>
                    <strong className={styles.stat} style={{ color: accent }}>{h.value}</strong>
                    <span>{h.label}</span>
                  </li>
                ))}
              </ul>
            )}

            {piece.links && (
              <div className={base.links}>
                {piece.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={l.primary ? 'btn-neon' : 'btn-outline'}>
                    {l.label} →
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {(details || tags) && (
          <div className={base.more}>
            {details && (
              <section>
                <h2 className={base.h2}>{piece.detailsTitle || (isEs ? `${piece.name}: qué hace` : `${piece.name}: what it does`)}</h2>
                <ul className={subpage.bullets}>
                  {details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </section>
            )}
            {tags && (
              <section>
                <h2 className={base.h2}>{t('tecnologias')}</h2>
                <div className={base.tags}>
                  {tags.map((tag, i) => (
                    <span key={i} className={base.tag}>{tag}</span>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </>
  );
}
