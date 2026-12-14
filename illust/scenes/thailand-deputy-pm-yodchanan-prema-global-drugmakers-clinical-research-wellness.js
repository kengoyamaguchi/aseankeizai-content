module.exports = (L, a) => {
  const {C, hills, ground, skyline, blocks, magnifier, person, flag, g} = L;
  const cross = g(445, 360, 0.7, '<rect x="-12" y="-36" width="24" height="72" rx="4" fill="#2F8F83"/><rect x="-36" y="-12" width="72" height="24" rx="4" fill="#2F8F83"/>');
  return {
    sun: [1090, 120, 40],
    body: hills(440) + ground(500) + skyline('th', 120, 500, 0.8) +
      blocks(380, 500, [[0, 130, 190], [140, 100, 140]], '#E9EEF4') + cross +
      magnifier(740, 330, 1) + person(900, 500, 1, C.teal) + person(960, 500, 0.95, C.navy) +
      flag('th', 1060, 260, 1, 240),
  };
};
