import { useEffect, useState } from 'react';
import { isSoundOn, playSound, setSoundOn } from '../../utils/sound';

// Buttons that go "POW!" make their own noise (utils/pow.js)
const POPPING = '.btn-brutal, .btn-brutal-outline, .nav-link';

const SoundToggle = ({ className = '' }) => {
  const [on, setOn] = useState(isSoundOn);

  useEffect(() => {
    if (!on) return undefined;
    const handleClick = event => {
      const target = event.target.closest(POPPING);
      if (target && !target.closest('[data-pow]')) playSound('pop');
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [on]);

  const toggle = () => {
    setSoundOn(!on);
    setOn(!on);
    if (!on) playSound('pop');
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label="Click sounds"
      className={`font-mono text-xs text-nb-black border-2 border-nb-black shadow-brutal-sm px-3 py-1 hover:-translate-y-0.5 transition-transform duration-150 ${on ? 'bg-nb-yellow' : 'bg-white'} ${className}`}
    >
      {on ? '🔊 Sound on' : '🔇 Sound off'}
    </button>
  );
};

export default SoundToggle;
