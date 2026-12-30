// Small flat drawings with thick ink lines, in the colours of the banner artwork.
// All are decorative, so they are hidden from screen readers.
const INK = '#0D0D0D';
const CREAM = '#FAFAF5';
const RED = '#F94A14';
const BLUE = '#0567F2';
const GREEN = '#4AAE08';
const YELLOW = '#FFE500';

const Drawing = ({ viewBox, className = '', children }) => (
  <svg viewBox={viewBox} className={`pointer-events-none select-none ${className}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

// Coffee, laptop and plant on a desk
export const DeskSpot = ({ className }) => (
  <Drawing viewBox="0 0 260 150" className={className}>
    <rect x="4" y="122" width="252" height="16" fill={YELLOW} />

    {/* mug and steam */}
    <path d="M70 84c18-2 20 24-2 24" />
    <path d="M24 74h46v34q0 14-14 14H38q-14 0-14-14z" fill={CREAM} />
    <ellipse cx="47" cy="75" rx="23" ry="5" fill={INK} />
    <path d="M38 62c-8-9 7-13 0-24M56 60c-8-9 7-13 0-22" />

    {/* laptop */}
    <rect x="92" y="40" width="102" height="72" rx="6" fill={INK} />
    <rect x="100" y="48" width="86" height="56" fill={BLUE} stroke="none" />
    <path d="M124 64l-12 12 12 12M162 64l12 12-12 12M149 60l-12 32" stroke={CREAM} strokeWidth="5" />
    <path d="M82 112h122l8 10H74z" fill={CREAM} />

    {/* plant */}
    <path d="M232 92q-4-26-26-34 2 26 26 34z" fill={GREEN} />
    <path d="M232 92q-2-34 14-48 12 26-14 48z" fill={GREEN} />
    <path d="M232 92q10-18 24-18-4 20-24 18z" fill={GREEN} />
    <path d="M216 92h32l-5 30h-22z" fill={RED} />

    {/* burst */}
    <path d="M199 30l4-14M207 36l13-10M210 46l15-1" />
  </Drawing>
);

// Paper plane with a dashed flight trail
export const PaperPlane = ({ className }) => (
  <Drawing viewBox="0 0 160 110" className={className}>
    <path d="M6 96c30 8 56-4 48-20s-32-2-12 10c14 8 34 0 48-18" strokeDasharray="2 10" />
    <path d="M58 42L154 8l-40 88-28-24z" fill={CREAM} />
    <path d="M86 72l-2 28 16-16z" fill={BLUE} />
    <path d="M154 8L86 72" />
  </Drawing>
);

// Sealed letter on the move
export const Envelope = ({ className }) => (
  <Drawing viewBox="0 0 160 110" className={className}>
    <path d="M6 46h22M2 64h26M10 82h18" />
    <rect x="42" y="30" width="100" height="68" rx="4" fill={CREAM} />
    <path d="M42 98l36-34M142 98l-36-34" />
    <path d="M42 34l50 40 50-40" />
    <circle cx="92" cy="74" r="11" fill={RED} />
    <path d="M140 20l4-13M149 26l9-8" />
  </Drawing>
);
