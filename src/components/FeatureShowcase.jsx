import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from './MotionPrimitives';

function TabIcon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'understand':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5.5 19c1.4-3.2 3.6-4.8 6.5-4.8S16.1 15.8 17.5 19" />
          <path d="M16.5 6.5c1.2.4 2 1.5 2 2.8" />
        </svg>
      );
    case 'pace':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    case 'grow':
      return (
        <svg {...common}>
          <path d="M4 19h16" />
          <path d="M7 16V11" />
          <path d="M12 16V8" />
          <path d="M17 16V5" />
        </svg>
      );
    case 'learn':
      return (
        <svg {...common}>
          <path d="M4 19V9l8-4 8 4v10" />
          <path d="M12 5v14" />
          <path d="M8 12h.01M8 15h.01M16 12h.01M16 15h.01" />
        </svg>
      );
    default:
      return null;
  }
}

function ModuleShell({ children, className = '', embedded = false, wide = false }) {
  const classes = [
    embedded ? 'feat-module' : 'bento-module',
    wide ? 'wide' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (embedded) {
    return <div className={classes}>{children}</div>;
  }

  return <Reveal className={classes}>{children}</Reveal>;
}

export function ProfileFeature({ data, embedded = false }) {
  const [selectedIdx, setSelectedIdx] = useState(data.touchpoints.length - 1);
  const activeTp = data.touchpoints[selectedIdx] || data.touchpoints[0];

  return (
    <ModuleShell embedded={embedded} wide>
      <div className="feat-copy">
        <span className="eyebrow">{data.kicker}</span>
        <h2>{data.heading}</h2>
        <p className="body">{data.body}</p>

        <div className="touch" role="list" aria-label="Lead touchpoints">
          {data.touchpoints.map((tp, idx) => (
            <button
              key={tp.channel}
              type="button"
              className={`touch-item${selectedIdx === idx ? ' active' : ''}`}
              onClick={() => setSelectedIdx(idx)}
            >
              <b>{tp.channel}</b>
              <span>{tp.detail}</span>
              <span className="day">{tp.day}</span>
            </button>
          ))}
        </div>

        {data.cta && (
          <Link className="go" to={data.cta.to}>
            {data.cta.label}
          </Link>
        )}
      </div>

      <div className="media">
        <div className="panel">
          <div className="who">
            <span className="av" aria-hidden="true">
              {data.profile.initial}
            </span>
            <div>
              <h3>{data.profile.name}</h3>
              <p className="small">{data.profile.subtitle}</p>
            </div>
            <span className="tag" style={{ marginLeft: 'auto', marginTop: 0 }}>
              {data.profile.intentTag}
            </span>
          </div>

          <div className="active-tp-pill">
            <span>{activeTp.channel}</span>
            <strong>{activeTp.detail}</strong>
            <small>{activeTp.day}</small>
          </div>

          <p style={{ marginTop: 10, color: '#33405A', fontSize: 13.5 }}>{data.profile.summary}</p>
          <p className="label go2">{data.profile.messageLabel}</p>
          <p className="bubble">{data.profile.message}</p>
        </div>

        <p className="small" style={{ marginTop: 8 }}>
          {data.caption}
        </p>
      </div>
    </ModuleShell>
  );
}

export function PaceFeature({ data, id, embedded = false }) {
  return (
    <ModuleShell embedded={embedded} wide>
      <div className="feat-copy">
        <span className="eyebrow">{data.kicker}</span>
        <h2>{data.heading}</h2>
        <p className="body">{data.body}</p>
      </div>

      <div className="media" id={id}>
        <div className="panel">
          <h3>{data.panelTitle}</h3>
          <div className="pace" style={{ marginTop: 6 }}>
            {data.rows.map((row) => (
              <div className="pace-row" key={row.source}>
                <b>{row.source}</b>
                <span>{row.action}</span>
                <span className="bars" aria-label={`${row.score} of 5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i key={n} className={n <= row.score ? 'on' : ''} />
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="small" style={{ marginTop: 8 }}>
          {data.caption}
        </p>
      </div>
    </ModuleShell>
  );
}

export function LearningFeature({ data, embedded = false }) {
  return (
    <ModuleShell embedded={embedded} wide>
      <div className="feat-copy">
        <span className="eyebrow">{data.kicker}</span>
        <h2>{data.heading}</h2>
        <p className="body">{data.body}</p>

        <div className="cases" style={{ marginTop: 4, marginBottom: 0 }}>
          {data.cases.map((item) => (
            <div className="case-row" key={item.id}>
              <span>
                <small>{item.id}</small>
                {item.journey}
              </span>
              <span className={item.success ? 'ok' : 'no'}>{item.outcome}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="media">
        <div className="panel">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
              flexWrap: 'wrap',
            }}
          >
            <h3>{data.recommendation.title}</h3>
            <span className="tag" style={{ margin: 0 }}>
              {data.recommendation.badge}
            </span>
          </div>
          <p className="label">{data.recommendation.patternLabel}</p>
          <p style={{ marginTop: 4, fontSize: 13.5, color: '#33405A' }}>
            {data.recommendation.pattern}
          </p>
          <p className="label go2">{data.recommendation.actionLabel}</p>
          <div className="bubble" style={{ marginTop: 6, fontWeight: 600 }}>
            {data.recommendation.action}
          </div>
        </div>

        <p className="small" style={{ marginTop: 8 }}>
          {data.caption}
        </p>
      </div>
    </ModuleShell>
  );
}

export function UpsellFeature({ data, id, embedded = false, wide = false }) {
  return (
    <ModuleShell embedded={embedded} wide={wide || embedded}>
      <div className="feat-copy">
        <span className="eyebrow">{data.kicker}</span>
        <h2>{data.heading}</h2>
        <p className="body">{data.body}</p>
      </div>

      <div className="media" id={id}>
        <div className="panel">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              paddingBottom: 8,
            }}
          >
            <h3>{data.panelTitle}</h3>
            <span className="tag" style={{ margin: 0 }}>
              {data.badge}
            </span>
          </div>

          {data.items.map((item) => (
            <div className="rec" key={item.name}>
              <span className="av" aria-hidden="true">
                {item.initial}
              </span>
              <div>
                <p>
                  <b>{item.name}</b> <span className="soft">{item.context}</span>
                </p>
                <p className="offer">{item.offer}</p>
                <p className="how">{item.how}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="small" style={{ marginTop: 8 }}>
          {data.caption}
        </p>
      </div>
    </ModuleShell>
  );
}

function tabFromHash(hash, tabs) {
  const clean = (hash || '').replace(/^#/, '');
  if (!clean) return null;
  return tabs.find((tab) => tab.hashIds.includes(clean))?.id ?? null;
}

/**
 * Interactive feature explorer with 4 tabs on home (includes Learn),
 * or 3 tabs on industry pages without learning content.
 */
export function FeatureExplorer({ features, includeLearning = true }) {
  const baseId = useId();
  const tabs = [
    {
      id: 'understand',
      label: 'Understand leads',
      hint: 'One profile per lead',
      icon: 'understand',
      hashIds: ['profile', 'understand'],
    },
    {
      id: 'pace',
      label: 'Smart follow-ups',
      hint: 'Right pace by source',
      icon: 'pace',
      hashIds: ['pace'],
    },
    {
      id: 'grow',
      label: 'Grow',
      hint: 'Next best offer',
      icon: 'grow',
      hashIds: ['upsell', 'grow'],
    },
    ...(includeLearning && features.learning
      ? [
          {
            id: 'learn',
            label: 'Learn',
            hint: 'Recommended tactics',
            icon: 'learn',
            hashIds: ['learn', 'learning'],
          },
        ]
      : []),
  ];

  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window === 'undefined') return 'understand';
    return tabFromHash(window.location.hash, tabs) || 'understand';
  });
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const tabRefs = useRef({});
  const listRef = useRef(null);

  useEffect(() => {
    const syncFromHash = () => {
      const matched = tabFromHash(window.location.hash, tabs);
      if (!matched) return;
      setActiveTab(matched);
      requestAnimationFrame(() => {
        document.getElementById('feature-explorer')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useLayoutEffect(() => {
    const el = tabRefs.current[activeTab];
    const list = listRef.current;
    if (!el || !list) return;

    const update = () => {
      const listRect = list.getBoundingClientRect();
      const tabRect = el.getBoundingClientRect();
      setIndicator({
        left: tabRect.left - listRect.left + list.scrollLeft,
        width: tabRect.width,
      });
    };

    update();
    el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    ro?.observe(list);
    window.addEventListener('resize', update);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [activeTab]);

  const selectTab = (tabId, hashId) => {
    setActiveTab(tabId);
    if (hashId && typeof window !== 'undefined') {
      const next = `#${hashId}`;
      if (window.location.hash !== next) {
        window.history.replaceState(null, '', next);
      }
    }
  };

  const onTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    const next = tabs[nextIndex];
    selectTab(next.id, next.hashIds[0]);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <div className="feature-explorer" id="feature-explorer">
      <div className="feature-tabs-shell">
        <div
          className="feature-tabs"
          role="tablist"
          aria-label="Product features"
          ref={listRef}
        >
          <motion.span
            className="feature-tab-indicator"
            aria-hidden="true"
            animate={{ left: indicator.left, width: indicator.width }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          />
          {tabs.map((tab, index) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                className={`feature-tab${selected ? ' active' : ''}`}
                onClick={() => selectTab(tab.id, tab.hashIds[0])}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <span className="feature-tab-icon">
                  <TabIcon name={tab.icon} />
                </span>
                <span className="feature-tab-copy">
                  <strong>{tab.label}</strong>
                  <small>{tab.hint}</small>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="feature-panels">
        <AnimatePresence mode="wait">
          {activeTab === 'understand' && (
            <motion.div
              key="understand"
              role="tabpanel"
              id={`${baseId}-panel-understand`}
              aria-labelledby={`${baseId}-understand`}
              className="feature-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProfileFeature data={features.profile} embedded />
            </motion.div>
          )}

          {activeTab === 'pace' && (
            <motion.div
              key="pace"
              role="tabpanel"
              id={`${baseId}-panel-pace`}
              aria-labelledby={`${baseId}-pace`}
              className="feature-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <PaceFeature data={features.pace} id={features.pace.id} embedded />
            </motion.div>
          )}

          {activeTab === 'grow' && (
            <motion.div
              key="grow"
              role="tabpanel"
              id={`${baseId}-panel-grow`}
              aria-labelledby={`${baseId}-grow`}
              className="feature-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <UpsellFeature data={features.upsell} id={features.upsell.id} embedded />
            </motion.div>
          )}

          {activeTab === 'learn' && features.learning && (
            <motion.div
              key="learn"
              role="tabpanel"
              id={`${baseId}-panel-learn`}
              aria-labelledby={`${baseId}-learn`}
              className="feature-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <LearningFeature data={features.learning} embedded />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
