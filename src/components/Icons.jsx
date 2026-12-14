export function BrandLogo({ dark = false, size = 34 }) {
  const strokeColor = dark ? '#ffffff' : '#0A2540';
  const dotColor = dark ? '#34D399' : '#0E9F6E';

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke={strokeColor} strokeLinecap="round">
        <path d="M10 18C38 18 48 50 66 50" strokeWidth="5" />
        <path d="M10 82C38 82 48 50 66 50" strokeWidth="5" />
        <path d="M18 34C40 34 50 50 66 50" strokeWidth="7" />
        <path d="M18 66C40 66 50 50 66 50" strokeWidth="7" />
        <path d="M26 50H66" strokeWidth="11" />
      </g>
      <circle cx="85" cy="50" r="11" fill={dotColor} />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M3 6h16M3 11h16M3 16h16" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 5l12 12M17 5L5 17" />
    </svg>
  );
}

export function PlayIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
      <path d="M10 6l15 9-15 9z" fill="#0A2540" />
    </svg>
  );
}

export function QuoteMarksIcon() {
  return (
    <svg className="qm" width="36" height="28" viewBox="0 0 36 28" aria-hidden="true">
      <path
        d="M0 28V16C0 7 5 1 14 0v6c-4 1-7 4-7 9h7v13zm20 0V16c0-9 5-15 14-16v6c-4 1-7 4-7 9h7v13z"
        fill="#34D399"
      />
    </svg>
  );
}

export function AudienceIcon({ name }) {
  switch (name) {
    case 'college':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-5 9 5" />
          <path d="M4 9h16" />
          <path d="M6 11.5v5.5M10 11.5v5.5M14 11.5v5.5M18 11.5v5.5" />
          <path d="M4 17.5h16M3 20.5h18" />
        </svg>
      );
    case 'school':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20.5V11l8-5 8 5v9.5" />
          <path d="M12 6V2.5" />
          <path d="M12 2.5h4l-1 1.3 1 1.3h-4" />
          <path d="M10 20.5v-4h4v4" />
          <circle cx="12" cy="11.5" r="1.6" />
          <path d="M2 20.5h20" />
        </svg>
      );
    case 'coaching':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3.5" width="18" height="11.5" rx="1.2" />
          <path d="M7 7.5h6M7 11h9" />
          <path d="M8 20.5l2.2-5.5M16 20.5l-2.2-5.5M12 15v5.5" />
        </svg>
      );
    case 'training':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4.5" width="16" height="10.5" rx="1.5" />
          <path d="M2 18.5h20" />
          <path d="M10 8l-2 1.8 2 1.8M14 8l2 1.8-2 1.8" />
        </svg>
      );
    case 'developer':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20.5V10h7v10.5" />
          <path d="M6.3 12.8h.9M8.8 12.8h.9M6.3 15.8h.9M8.8 15.8h.9" />
          <path d="M15 20.5V4" />
          <path d="M11.5 4.5H22" />
          <path d="M15 7.5l3-3" />
          <path d="M20.5 4.5v4" />
          <path d="M19.3 8.5h2.4" />
          <path d="M2 20.5h20" />
        </svg>
      );
    case 'broker':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 21V3" />
          <path d="M5 5h13" />
          <path d="M9.5 5v3M15.5 5v3" />
          <rect x="8" y="8" width="9.5" height="6" rx="1" />
          <path d="M2.5 21h5" />
        </svg>
      );
    case 'partner':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="5" cy="18" r="2.5" />
          <circle cx="19" cy="18" r="2.5" />
          <path d="M10.8 7.2l-4.6 8.6M13.2 7.2l4.6 8.6M7.5 18h9" />
        </svg>
      );
  }
}

export function CapabilityIcon({ name }) {
  switch (name) {
    case 'converge':
      return (
        <svg className="ic" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 8c12 0 14 14 24 14M4 36c12 0 14-14 24-14M4 22h24" />
          <circle cx="35" cy="22" r="5" fill="currentColor" />
        </svg>
      );
    case 'searchPlus':
      return (
        <svg className="ic" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="19" cy="19" r="12" />
          <path d="M28 28l10 10" />
          <path d="M14 19h10M19 14v10" />
        </svg>
      );
    case 'bars':
      return (
        <svg className="ic" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 34h6V22H6zM19 34h6V14h-6zM32 34h6V6h-6z" />
        </svg>
      );
    case 'chat':
      return (
        <svg className="ic" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8h32v22H18l-8 7v-7H6z" />
          <path d="M13 16h18M13 22h11" />
        </svg>
      );
    case 'document':
      return (
        <svg className="ic" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 6h18l8 8v24H10z" />
          <path d="M16 20h14M16 26h14M16 32h8" />
        </svg>
      );
    case 'trendUp':
    default:
      return (
        <svg className="ic" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 32l10-10 7 6 15-16" />
          <path d="M30 12h8v8" />
        </svg>
      );
  }
}
