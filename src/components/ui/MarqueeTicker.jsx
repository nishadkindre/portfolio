import React from 'react';

const SEGMENT = 'FULL STACK DEV  ✦  REACT  ✦  NODE.JS  ✦  TYPESCRIPT  ✦  MYSQL  ✦  DOCKER  ✦  ';

const MarqueeTicker = () => {
  // Each span holds 4× the segment so the -50% translateX loop is seamless
  const content = SEGMENT.repeat(4);

  return (
    <div
      className="border-y-[3px] border-nb-black bg-nb-black overflow-hidden select-none py-3"
      aria-hidden="true"
    >
      <div className="flex w-max animate-ticker motion-reduce:animate-none whitespace-nowrap">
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
