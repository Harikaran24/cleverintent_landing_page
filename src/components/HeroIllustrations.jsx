import { useState } from 'react';
import { motion } from 'framer-motion';

const SOURCE_POSITIONS = [14, 32, 50, 68, 86];
const OUTPUT_POSITIONS = [24, 50, 76];

const INSPECTOR_TOUCHPOINTS = [
  { channel: 'Meta ad', detail: 'Clicked Data Science ad', day: 'Mon' },
  { channel: 'Google ads', detail: 'Searched weekend batch', day: 'Tue' },
  { channel: 'WhatsApp', detail: '“What are the fees?”', day: 'Wed' },
  { channel: 'Website', detail: 'Checked batch timings', day: 'Fri' },
  { channel: 'Walk-in', detail: 'Visited with a parent', day: 'Sat' },
];

export function HomeSignalArt({ label, sources, outputs }) {
  const [activeNode, setActiveNode] = useState('src-2');

  const activeSourceIndex = activeNode?.startsWith('src-') ? Number(activeNode.slice(4)) : 2;
  const activeOutputIndex = activeNode?.startsWith('out-') ? Number(activeNode.slice(4)) : 0;

  return (
    <div className="console-frame">
      <div className="console-topbar">
        <div className="console-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>CleverIntent Signal Engine</span>
        <span className="console-badge">
          <span className="pulse-dot" />
          One clear signal
        </span>
      </div>

      <div className="crm-workspace">
        <div className="home-art" role="img" aria-label={label}>
          <svg className="ln wide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <g fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke">
              <path d="M-2 14C30 14 25 50 56 50" stroke="#fff" strokeOpacity={activeNode === 'src-0' ? 1 : 0.42} strokeWidth={activeNode === 'src-0' ? 5 : 3.5} vectorEffect="non-scaling-stroke" />
              <path d="M-2 32C30 32 25 50 56 50" stroke="#fff" strokeOpacity={activeNode === 'src-1' ? 1 : 0.52} strokeWidth={activeNode === 'src-1' ? 6.5 : 5} vectorEffect="non-scaling-stroke" />
              <path d="M-2 50C30 50 25 50 56 50" stroke="#fff" strokeOpacity={activeNode === 'src-2' ? 1 : 0.7} strokeWidth={activeNode === 'src-2' ? 10 : 7} vectorEffect="non-scaling-stroke" />
              <path d="M-2 68C30 68 25 50 56 50" stroke="#fff" strokeOpacity={activeNode === 'src-3' ? 1 : 0.52} strokeWidth={activeNode === 'src-3' ? 6.5 : 5} vectorEffect="non-scaling-stroke" />
              <path d="M-2 86C30 86 25 50 56 50" stroke="#fff" strokeOpacity={activeNode === 'src-4' ? 1 : 0.42} strokeWidth={activeNode === 'src-4' ? 5 : 3.5} vectorEffect="non-scaling-stroke" />
              <path className="flow" d="M56 50C70 50 73 24 90 24" stroke="#34D399" strokeWidth={activeNode === 'out-0' ? 5 : 3.5} vectorEffect="non-scaling-stroke" />
              <path className="flow" d="M56 50C70 50 73 50 90 50" stroke="#34D399" strokeWidth={activeNode === 'out-1' ? 5 : 3.5} vectorEffect="non-scaling-stroke" />
              <path className="flow" d="M56 50C70 50 73 76 90 76" stroke="#34D399" strokeWidth={activeNode === 'out-2' ? 5 : 3.5} vectorEffect="non-scaling-stroke" />
            </g>
          </svg>

          <svg className="ln narrow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <g fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke">
              <path d="M-2 14C27 14 21 50 50 50" stroke="#fff" strokeOpacity="0.55" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
              <path d="M-2 32C27 32 21 50 50 50" stroke="#fff" strokeOpacity="0.65" strokeWidth="5" vectorEffect="non-scaling-stroke" />
              <path d="M-2 50C27 50 21 50 50 50" stroke="#fff" strokeOpacity="0.85" strokeWidth="8" vectorEffect="non-scaling-stroke" />
              <path d="M-2 68C27 68 21 50 50 50" stroke="#fff" strokeOpacity="0.65" strokeWidth="5" vectorEffect="non-scaling-stroke" />
              <path d="M-2 86C27 86 21 50 50 50" stroke="#fff" strokeOpacity="0.55" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
              <path className="flow" d="M50 50C68 50 72 24 90 24" stroke="#34D399" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
              <path className="flow" d="M50 50C68 50 72 50 90 50" stroke="#34D399" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
              <path className="flow" d="M50 50C68 50 72 76 90 76" stroke="#34D399" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>

          <span className="hub" aria-hidden="true" />

          {sources.map((src, idx) => (
            <button
              type="button"
              key={src}
              className={`src${activeNode === `src-${idx}` ? ' active' : ''}`}
              style={{ top: `${SOURCE_POSITIONS[idx]}%` }}
              onMouseEnter={() => setActiveNode(`src-${idx}`)}
              onClick={() => setActiveNode(`src-${idx}`)}
            >
              {src}
            </button>
          ))}

          {outputs.map((out, idx) => (
            <button
              type="button"
              key={out}
              className={`out${activeNode === `out-${idx}` ? ' active' : ''}`}
              style={{ top: `${OUTPUT_POSITIONS[idx]}%` }}
              onMouseEnter={() => setActiveNode(`out-${idx}`)}
              onClick={() => setActiveNode(`out-${idx}`)}
            >
              {out}
            </button>
          ))}
        </div>

        <div className="crm-inspector">
          <div className="inspector-head">
            <div className="inspector-person">
              <span className="inspector-av" aria-hidden="true">
                P
              </span>
              <div>
                <b>Priya</b>
                <span>4 touchpoints, 1 person</span>
              </div>
            </div>
            <span className="inspector-tag">Ready to enrol</span>
          </div>

          <div className="inspector-log">
            {INSPECTOR_TOUCHPOINTS.map((tp, idx) => (
              <div
                key={tp.channel}
                className={`inspector-row${activeNode?.startsWith('src-') && activeSourceIndex === idx ? ' highlight' : ''}`}
              >
                <span>
                  <b>{tp.channel}</b> · {tp.detail}
                </span>
                <span>{tp.day}</span>
              </div>
            ))}
          </div>

          <div className="inspector-reply">
            <small>Next best message</small>
            <p>
              Hi Priya! Here are the weekend batch fees, with a short summary for your parents.
              Shall I book a counselling call this week?
            </p>
          </div>
        </div>
      </div>

      <div className="console-footer">
        <div className="console-stat">
          <span>Active channel</span>
          <strong>{sources[activeSourceIndex]}</strong>
        </div>
        <div className="console-stat">
          <span>Signal output</span>
          <strong>{outputs[activeOutputIndex]}</strong>
        </div>
        <div className="console-stat">
          <span>Lead profile</span>
          <strong>4 enquiries → 1 person</strong>
        </div>
      </div>
    </div>
  );
}

export function CampusIllustration() {
  const columns = [252, 314, 376, 438, 500];
  return (
    <svg viewBox="0 0 640 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="600" fill="#E3F5EE" />
      <circle cx="530" cy="120" r="84" fill="#CDEFE0" />
      <path d="M-20 70C207 70 165 232 392 232" fill="none" stroke="#0A2540" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
      <path d="M-20 150C207 150 165 232 392 232" fill="none" stroke="#0A2540" strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" />
      <path d="M-20 230C207 230 165 232 392 232" fill="none" stroke="#0A2540" strokeOpacity="0.5" strokeWidth="9" strokeLinecap="round" />
      <path d="M-20 310C207 310 165 232 392 232" fill="none" stroke="#0A2540" strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" />
      <path d="M-20 390C207 390 165 232 392 232" fill="none" stroke="#0A2540" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
      <rect y="500" width="640" height="100" fill="#CDEFE0" />
      <ellipse cx="400" cy="506" rx="236" ry="10" fill="#0A2540" fillOpacity="0.12" />
      <rect x="230" y="268" width="340" height="204" fill="#0F2F52" />
      <rect x="230" y="268" width="10" height="204" fill="#1B4670" />
      {columns.map((x) => (
        <g key={x}>
          <rect x={x} y="288" width="24" height="170" fill="#F3F5F9" />
          <rect x={x - 4} y="282" width="32" height="8" fill="#F3F5F9" />
          <rect x={x - 4} y="456" width="32" height="8" fill="#F3F5F9" />
          <rect x={x + 16} y="290" width="8" height="166" fill="#D6DEE8" />
        </g>
      ))}
      <rect x="218" y="256" width="364" height="14" fill="#0A2540" />
      <path d="M222 258L400 186L578 258Z" fill="#0A2540" />
      <path d="M400 186L578 258H520Z" fill="#12355A" />
      <circle cx="400" cy="232" r="15" fill="#34D399" stroke="#fff" strokeWidth="3" />
      <rect x="214" y="472" width="372" height="10" fill="#0A2540" />
      <rect x="200" y="482" width="400" height="10" fill="#12355A" />
      <rect x="186" y="492" width="428" height="10" fill="#1B4670" />
      <rect x="122" y="420" width="10" height="82" fill="#0A2540" />
      <circle cx="127" cy="410" r="44" fill="#0E9F6E" />
      <circle cx="114" cy="396" r="20" fill="#34D399" fillOpacity="0.6" />
      <rect x="604" y="446" width="8" height="56" fill="#0A2540" />
      <circle cx="608" cy="438" r="32" fill="#0E9F6E" />
      <circle cx="598" cy="428" r="14" fill="#34D399" fillOpacity="0.6" />
    </svg>
  );
}

const STARS = [
  [341, 48, 0.5], [59, 28, 0.7], [106, 103, 0.7], [69, 139, 0.3], [48, 32, 0.5],
  [438, 27, 0.3], [102, 151, 0.5], [70, 221, 0.7], [136, 67, 0.7], [606, 25, 0.7],
  [609, 111, 0.3], [236, 21, 0.7], [146, 84, 0.5], [157, 148, 0.3], [594, 88, 0.7],
  [195, 36, 0.7], [594, 173, 0.3], [391, 34, 0.7], [74, 154, 0.3], [220, 137, 0.7],
  [554, 119, 0.5], [486, 159, 0.5], [380, 86, 0.3], [194, 188, 0.3], [93, 157, 0.5],
  [547, 136, 0.5],
];

const TOWERS = [
  { x: 30, y: 330, w: 100, h: 230, fill: '#0F2F52', cols: 4, rows: 8, pattern: (r, c) => ((r + c) % 3 === 0 ? 'mint' : (r * 3 + c) % 4 === 0 ? 'lit' : 'dark') },
  { x: 146, y: 236, w: 118, h: 324, fill: '#123A60', cols: 5, rows: 11, pattern: (r, c) => ((r + c) % 4 === 1 ? 'mint' : (r + c) % 2 === 0 ? 'lit' : 'dark') },
  { x: 282, y: 300, w: 96, h: 260, fill: '#0F2F52', cols: 4, rows: 9, pattern: (r, c) => ((r * 2 + c) % 5 === 2 ? 'mint' : (r + c) % 3 === 1 ? 'lit' : 'dark') },
  { x: 394, y: 156, w: 132, h: 404, fill: '#14406A', cols: 6, rows: 14, pattern: (r, c) => ((r + c * 2) % 7 === 3 ? 'mint' : (r * 2 + c) % 3 === 0 ? 'lit' : 'dark') },
  { x: 544, y: 272, w: 112, h: 288, fill: '#0F2F52', cols: 5, rows: 10, pattern: (r, c) => ((r + c) % 5 === 1 ? 'mint' : (r + c * 2) % 4 === 0 ? 'lit' : 'dark') },
];

export function SkylineIllustration({ gradientId = 'sky-grad' }) {
  return (
    <svg viewBox="0 0 640 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A2540" />
          <stop offset="1" stopColor="#1A5276" />
        </linearGradient>
      </defs>
      <rect width="640" height="600" fill={`url(#${gradientId})`} />
      <circle cx="520" cy="96" r="56" fill="#34D399" fillOpacity="0.2" />
      {STARS.map(([cx, cy, opacity], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.4" fill="#fff" fillOpacity={opacity} />
      ))}
      <path d="M-20 60C236 60 190 112 446 112" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      <path d="M-20 130C236 130 190 112 446 112" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" />
      <path d="M-20 200C236 200 190 112 446 112" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="8" strokeLinecap="round" />
      <path d="M-20 270C236 270 190 112 446 112" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" />
      <path d="M-20 340C236 340 190 112 446 112" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      {TOWERS.map((t, ti) => (
        <g key={ti}>
          <rect x={t.x} y={t.y} width={t.w} height={t.h} fill={t.fill} />
          <rect x={t.x} y={t.y} width="5" height={t.h} fill="#1E5585" />
          {Array.from({ length: t.rows }).map((_, r) =>
            Array.from({ length: t.cols }).map((__, c) => {
              const kind = t.pattern(r, c);
              const fill = kind === 'mint' ? '#34D399' : kind === 'lit' ? '#FFFFFF' : '#0A2540';
              const fillOpacity = kind === 'mint' ? 0.9 : 0.55;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={t.x + 16 + c * 20}
                  y={t.y + 22 + r * 26}
                  width="9"
                  height="13"
                  fill={fill}
                  fillOpacity={fillOpacity}
                />
              );
            })
          )}
        </g>
      ))}
      <rect y="560" width="640" height="40" fill="#071B30" />
      <path d="M460 150C447 132 434 118 434 102a26 26 0 1 1 52 0c0 16-13 30-26 48z" fill="#34D399" />
      <circle cx="460" cy="102" r="10" fill="#0A2540" />
    </svg>
  );
}

export function EducationCampusArt({ label, cards }) {
  return (
    <div className="console-frame light-frame">
      <div className="console-topbar">
        <div className="console-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>Admissions Signal Board</span>
        <span className="console-badge">
          <span className="pulse-dot" />
          Live readiness
        </span>
      </div>

      <div className="art" role="img" aria-label={label}>
        <img
          className="hero-photo"
          src="/assets/education-campus.jpg"
          alt=""
          width="1280"
          height="720"
        />
        <div className="art-scrim-light" aria-hidden="true" />

        <motion.div
          className="fl m-down"
          style={{ top: '7%', left: '5%' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <span className="lab">{cards.whatsappLabel}</span>
          {cards.whatsappText}
        </motion.div>

        <motion.div
          className="fl ok"
          style={{ top: '7%', right: '5%' }}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {cards.statusText}
        </motion.div>

        <motion.div
          className="fl"
          style={{ bottom: '6%', left: '5%' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <b>{cards.leadName}</b>
          <span className="s">{cards.leadSubtitle}</span>
          <span className="pill">{cards.leadPill}</span>
        </motion.div>
      </div>
    </div>
  );
}

export function RealEstateSkylineArt({ label, cards }) {
  return (
    <div className="console-frame">
      <div className="console-topbar">
        <div className="console-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>Buyer Intent Console</span>
        <span className="console-badge">
          <span className="pulse-dot" />
          Site visit radar
        </span>
      </div>

      <div className="art" role="img" aria-label={label}>
        <img
          className="hero-photo"
          src="/assets/real-estate-skyline.jpg"
          alt=""
          width="1280"
          height="720"
        />
        <div className="art-scrim-dark" aria-hidden="true" />

        <motion.div
          className="fl ok"
          style={{ top: '7%', left: '5%' }}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {cards.statusText}
        </motion.div>

        <motion.div
          className="fl"
          style={{ top: '38%', left: '5%' }}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <span className="lab">{cards.whatsappLabel}</span>
          {cards.whatsappText}
        </motion.div>

        <motion.div
          className="fl"
          style={{ bottom: '6%', right: '5%' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <b>{cards.leadName}</b>
          <span className="s">{cards.leadSubtitle}</span>
          <span className="pill">{cards.leadPill}</span>
        </motion.div>
      </div>
    </div>
  );
}
