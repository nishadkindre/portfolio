import { useEffect } from 'react';
import { STARBURST_POINTS } from '../../utils/starburst';

// Comic panel for anything that doesn't exist; pass the buttons as children
const ComicNotFound = ({ title, message, children }) => {
  // The server answers every address with the app, so tell search engines not to list this one
  useEffect(() => {
    const previousTitle = document.title;
    const robots = document.querySelector('meta[name="robots"]');
    const directive = robots?.getAttribute('content');

    document.title = 'Page not found — Nishad Kindre';
    robots?.setAttribute('content', 'noindex');

    return () => {
      document.title = previousTitle;
      robots?.setAttribute('content', directive);
    };
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
      <div className="border-[3px] border-nb-black bg-nb-yellow halftone shadow-brutal-xl px-6 py-10 md:p-14 text-center">
        <div className="relative w-56 h-56 md:w-64 md:h-64 mx-auto -rotate-6" aria-hidden="true">
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <polygon points={STARBURST_POINTS} fill="#F94A14" stroke="#0D0D0D" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-display font-black italic text-5xl md:text-6xl text-nb-white [text-shadow:3px_3px_0_#0D0D0D]">
            ZAP!
          </span>
        </div>

        <h1 className="font-display font-black text-nb-black text-clamp-3xl leading-tight mt-6">{title}</h1>
        <p className="inline-block mt-5 border-[3px] border-nb-black bg-white shadow-brutal-sm px-4 py-2 font-mono text-sm text-nb-black break-all">
          {message}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">{children}</div>
      </div>
    </div>
  );
};

export default ComicNotFound;
