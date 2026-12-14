import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CloseIcon, PlayIcon, QuoteMarksIcon } from './Icons';
import { Reveal } from './MotionPrimitives';

export default function TestimonialsSection({ data }) {
  const [videoMedia, setVideoMedia] = useState(null);

  useEffect(() => {
    if (!videoMedia) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setVideoMedia(null);
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [videoMedia]);

  const hasVideo = Boolean(data.video.youtubeId || data.video.mp4);

  return (
    <section className="band grid-bg" id="testimonials">
      <div className="wrap">
        <Reveal className="band-head">
          <h2>{data.heading}</h2>
          <p className="lead">{data.lead}</p>
        </Reveal>

        <Reveal className="testi" delay={0.05}>
          <figure className="tv">
            {hasVideo ? (
              <button
                className="vid"
                type="button"
                aria-label="Play customer video"
                onClick={() => setVideoMedia(data.video)}
              >
                {data.video.cover && <img src={data.video.cover} alt="" />}
                <span className="play" aria-hidden="true">
                  <PlayIcon />
                </span>
              </button>
            ) : (
              <div className="vid ph">
                {data.video.isPlaceholder && <span className="ph-tag">Placeholder</span>}
                <span className="play" aria-hidden="true">
                  <PlayIcon />
                </span>
                <p className="vt">{data.video.title}</p>
                <p className="vs">{data.video.subtitle}</p>
              </div>
            )}
            <figcaption>
              <b>{data.video.name}</b>
              <span>{data.video.roleOrg}</span>
            </figcaption>
          </figure>

          <figure className={`tq img${data.photo.isPlaceholder ? ' ph' : ''}`}>
            {data.photo.isPlaceholder && <span className="ph-tag">Placeholder</span>}
            <div className="photo">
              {data.photo.src ? (
                <img src={data.photo.src} alt={data.photo.name} />
              ) : (
                <svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <rect width="120" height="120" fill="#E3F5EE" />
                  <circle cx="60" cy="48" r="20" fill="#9ADBC0" />
                  <path d="M24 112c4-24 18-36 36-36s32 12 36 36" fill="#9ADBC0" />
                </svg>
              )}
            </div>
            <blockquote>“{data.photo.quote}”</blockquote>
            <figcaption>
              <b>{data.photo.name}</b>
              <span>{data.photo.roleOrg}</span>
            </figcaption>
          </figure>

          <div className="tq-row">
            {data.written.map((item, idx) => (
              <figure className={`tq${item.isPlaceholder ? ' ph' : ''}`} key={idx}>
                {item.isPlaceholder && <span className="ph-tag">Placeholder</span>}
                <QuoteMarksIcon />
                <blockquote>“{item.quote}”</blockquote>
                <figcaption>
                  <span className="av" aria-hidden="true">
                    {item.initial || '?'}
                  </span>
                  <span>
                    <b>{item.name}</b>
                    <span>{item.roleOrg}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {videoMedia && (
          <motion.div
            className="modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setVideoMedia(null);
            }}
          >
            <motion.div
              className="dlg vdlg"
              role="dialog"
              aria-modal="true"
              aria-label="Customer video"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
            >
              <button
                className="x"
                type="button"
                aria-label="Close video"
                onClick={() => setVideoMedia(null)}
              >
                <CloseIcon />
              </button>
              <div className="vbox">
                {videoMedia.youtubeId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoMedia.youtubeId)}?autoplay=1&rel=0`}
                    title="Customer video"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <video src={videoMedia.mp4} controls autoPlay playsInline />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
