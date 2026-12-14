import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CapabilityIcon, CloseIcon } from './Icons';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

export default function CaseStudiesSection({ data }) {
  const [activeStudy, setActiveStudy] = useState(null);

  useEffect(() => {
    if (!activeStudy) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveStudy(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeStudy]);

  return (
    <section className="band slate" id="case-studies">
      <div className="wrap">
        <Reveal className="band-head">
          <h2>{data.heading}</h2>
          <p className="lead">{data.lead}</p>
        </Reveal>

        <StaggerGroup className="cs-grid">
          {data.items.map((item) => (
            <StaggerItem key={item.id}>
              <article className="cs" style={{ height: '100%' }}>
                <div className="cap-icon-box">
                  <CapabilityIcon name={item.icon} />
                </div>
                <p className="type">{item.type}</p>
                <h3>{item.title}</h3>
                <p className="sum">{item.summary}</p>
                <button
                  className="go more-btn"
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setActiveStudy(item)}
                >
                  Read full case study
                </button>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="small" style={{ marginTop: 18 }}>
          {data.disclaimer}
        </p>
      </div>

      <AnimatePresence>
        {activeStudy && (
          <motion.div
            className="modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveStudy(null);
            }}
          >
            <motion.div
              className="dlg"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${activeStudy.id}-title`}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="dlg-in">
                <button
                  className="x"
                  type="button"
                  aria-label="Close case study"
                  onClick={() => setActiveStudy(null)}
                >
                  <CloseIcon />
                </button>

                <p className="kicker">{activeStudy.type}</p>
                <h2 id={`${activeStudy.id}-title`}>{activeStudy.title}</h2>
                <p className="lead">{activeStudy.summary}</p>

                <div className="dlg-body">
                  <section>
                    <h3>The challenge</h3>
                    <p>{activeStudy.challenge}</p>
                  </section>
                  <section>
                    <h3>How CleverIntent helps</h3>
                    <ul>
                      {activeStudy.howItHelps.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </section>
                  <section>
                    <h3>What changes</h3>
                    <p>{activeStudy.whatChanges}</p>
                  </section>
                </div>

                <div className="dlg-foot">
                  <a
                    className="btn primary"
                    href="#demo"
                    onClick={() => setActiveStudy(null)}
                  >
                    Book a free demo
                  </a>
                  <p className="small">{data.modalDisclaimer}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
