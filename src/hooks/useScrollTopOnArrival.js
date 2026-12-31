import { useLayoutEffect } from 'react';
import { useNavigationType } from 'react-router-dom';

// Start at the top when arriving from a link; leave the position alone on back/forward
const useScrollTopOnArrival = key => {
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [key, navigationType]);
};

export default useScrollTopOnArrival;
