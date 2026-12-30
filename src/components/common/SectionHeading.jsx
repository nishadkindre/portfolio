import React from 'react';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import Burst from './Burst';

const TONES = {
  yellow: 'bg-nb-yellow',
  blue: 'bg-nb-comic-blue !text-nb-white',
  red: 'bg-nb-comic-red',
  green: 'bg-nb-comic-green'
};

const SectionHeading = ({ number, title, tone = 'yellow', className = '' }) => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`section-heading transition-all duration-700 ${
        hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {number && (
        <span className={`section-heading-num shrink-0 ${TONES[tone]}`}>{number}.</span>
      )}
      <span className="section-heading-title min-w-0 mr-2 sm:mr-4">
        {title}
        <Burst className="absolute -top-3 -right-5 w-5 h-5" />
      </span>
      <span className="section-heading-line" />
    </div>
  );
};

export default SectionHeading;
