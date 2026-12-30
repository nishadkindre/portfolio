// Three comic "burst" strokes, like the ones in the banner artwork
const Burst = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" className={`pointer-events-none ${className}`} aria-hidden="true">
    <path d="M4 12 L3 3" />
    <path d="M10 14 L18 6" />
    <path d="M12 20 L21 19" />
  </svg>
);

export default Burst;
