import { Children, useEffect, useRef, useState } from 'react';

const arrowClasses =
  'w-10 h-10 border-2 border-nb-black bg-white font-mono font-bold shadow-brutal-sm transition-all duration-150 hover:bg-nb-yellow active:shadow-none disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed disabled:hover:bg-white';

// Horizontal scroll-snap track: swipe or trackpad on touch devices, arrow buttons when the cards overflow
const Carousel = ({ children, label }) => {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: true });
  const count = Children.count(children);

  useEffect(() => {
    const track = trackRef.current;
    const update = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      setEdges({ atStart: track.scrollLeft <= 4, atEnd: track.scrollLeft >= maxScroll - 4 });
    };

    update();
    track.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);

    return () => {
      track.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, [count]);

  const scrollByCard = direction => {
    const track = trackRef.current;
    const card = track.firstElementChild;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' });
  };

  const isScrollable = !(edges.atStart && edges.atEnd);

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      {/* Padding leaves room for the cards' hover lift, tilt and hard shadows */}
      <ul ref={trackRef} className="flex gap-6 overflow-x-auto snap-x snap-mandatory -mx-2 px-2 scroll-px-2 pt-3 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {Children.map(children, child => (
          <li className="snap-start shrink-0 w-[85%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">{child}</li>
        ))}
      </ul>

      {isScrollable && (
        <div className="flex justify-end gap-3 mt-6">
          <button type="button" onClick={() => scrollByCard(-1)} disabled={edges.atStart} className={arrowClasses} aria-label="Previous">
            ←
          </button>
          <button type="button" onClick={() => scrollByCard(1)} disabled={edges.atEnd} className={arrowClasses} aria-label="Next">
            →
          </button>
        </div>
      )}
    </div>
  );
};

export default Carousel;
