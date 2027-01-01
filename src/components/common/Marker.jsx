import { useEffect, useRef } from 'react';
import { markOnView } from '../../utils/marker';

// a circle needs more room than a line, or it cuts through the first and last letters
const CIRCLE_PADDING = [4, 9, 4, 9];

// Words with a hand-drawn mark: type is any Rough Notation type, such as highlight, underline or circle
const Marker = ({ children, type = 'highlight', color = '#FFE500', className = '' }) => {
  const ref = useRef(null);

  // the delay lets the section finish fading in before the stroke is drawn
  useEffect(() => markOnView([ref.current], { type, color, ...(type === 'circle' && { padding: CIRCLE_PADDING }) }, 600), [type, color]);

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
};

export default Marker;
