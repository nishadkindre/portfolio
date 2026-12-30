import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Jumps to the section named in the URL (e.g. /#blog) when the home page is reached from another page or a shared link
const useHashScroll = () => {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const frame = requestAnimationFrame(() => {
      const id = hash.slice(1);
      if (id === 'hero') window.scrollTo({ top: 0, behavior: 'instant' });
      else document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });

    return () => cancelAnimationFrame(frame);
  }, [hash, key]);
};

export default useHashScroll;
