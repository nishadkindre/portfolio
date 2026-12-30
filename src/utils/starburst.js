// Points of a jagged comic "explosion" inside a 100×100 box
const SPIKES = 14;

export const STARBURST_POINTS = Array.from({ length: SPIKES * 2 }, (_, i) => {
  const angle = (Math.PI * i) / SPIKES - Math.PI / 2;
  // alternate long and short points, with every other long one a little shorter
  const radius = i % 2 ? 34 : i % 4 ? 44 : 49;
  return `${(50 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle)).toFixed(1)}`;
}).join(' ');
