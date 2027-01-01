// Optional click sounds (ZzFX). Off until the visitor turns them on in the footer.
const STORAGE_KEY = 'sound';

// ZzFX settings, in its parameter order: volume, randomness, frequency, attack, sustain, release, shape...
const SOUNDS = {
  pop: [0.8, 0.05, 320, 0, 0.01, 0.07, 0, 1.6, 18],
  pow: [1.1, 0.05, 160, 0, 0.03, 0.22, 4, 2, -4, 0, 0, 0, 0, 0.6]
};

const readPreference = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'on';
  } catch {
    return false; // storage can be blocked
  }
};

let soundOn = readPreference();

export const isSoundOn = () => soundOn;

export const setSoundOn = value => {
  soundOn = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off');
  } catch {
    // the choice then lasts until the page is reloaded
  }
};

export const playSound = async name => {
  if (!soundOn) return;
  // ZzFX creates an AudioContext as soon as it is imported, so it is only loaded once sound is wanted
  const { zzfx, ZZFX } = await import('zzfx');
  await ZZFX.audioContext.resume();
  zzfx(...SOUNDS[name]);
};
