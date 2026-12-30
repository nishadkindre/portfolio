// Slanted, inked edge along the top or bottom of a tinted section, echoing the diagonal in the hero banner.
// The section needs `relative` and enough vertical padding to hold it.
const SlantDivider = ({ position }) => (
  <svg
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    className={`absolute left-0 w-full h-[clamp(1.5rem,4vw,3.5rem)] overflow-visible pointer-events-none ${position === 'top' ? '-top-px' : '-bottom-px'}`}
    aria-hidden="true"
  >
    {/* the neighbouring sections' background colour (nb-white) */}
    <polygon points={position === 'top' ? '0,0 100,0 0,100' : '100,0 100,100 0,100'} fill="#FAFAF5" />
    <line x1="0" y1="100" x2="100" y2="0" stroke="#0D0D0D" strokeWidth="3" vectorEffect="non-scaling-stroke" />
  </svg>
);

export default SlantDivider;
