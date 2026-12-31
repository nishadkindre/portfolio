import React from 'react';

const SKILLS = ['FULL STACK DEV', 'REACT', 'NODE.JS', 'TYPESCRIPT', 'MYSQL', 'DOCKER'];
const MIN_HALF_LENGTH = 280; // characters needed to stay wider than a large screen
const CHARS_PER_SECOND = 9.5;

const MarqueeTicker = ({ items = SKILLS }) => {
  // Each span holds enough copies of the list for the -50% translateX loop to be seamless
  const segment = items.map(item => `${item}  ✦  `).join('');
  const content = segment.repeat(Math.ceil(MIN_HALF_LENGTH / segment.length));

  return (
    <div
      className="relative z-10 border-y-[3px] border-nb-black bg-nb-black overflow-hidden select-none py-3"
      aria-hidden="true"
    >
      <div className="flex w-max animate-ticker motion-reduce:animate-none whitespace-nowrap" style={{ animationDuration: `${content.length / CHARS_PER_SECOND}s` }}>
        <span className="font-mono font-bold text-nb-yellow text-sm tracking-[0.25em] uppercase shrink-0">
          {content}
        </span>
        <span
          className="font-mono font-bold text-nb-yellow text-sm tracking-[0.25em] uppercase shrink-0"
          aria-hidden="true"
        >
          {content}
        </span>
      </div>
    </div>
  );
};

export default MarqueeTicker;
