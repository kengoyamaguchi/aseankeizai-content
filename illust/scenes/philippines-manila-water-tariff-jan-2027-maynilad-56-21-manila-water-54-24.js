module.exports = (L, a) => {
  const {C, hills, ground, skyline, house, person, coins, arrow, flag, clouds, g} = L;
  const drop = g(560, 330, 1.0, `<path d="M0 -80 C34 -36 46 -14 0 14 C-46 -14 -34 -36 0 -80 Z" fill="#2F7FC1"/><path d="M-14 -36 C-20 -22 -18 -10 -8 -2" stroke="#BFDDF5" stroke-width="6" fill="none" stroke-linecap="round"/>`);
  return {
    sun: [1060, 130, 46],
    body: hills(440) + ground(540) + clouds([[640, 150, 0.9]]) +
      skyline('ph', 860, 540, 0.85) +
      house(140, 540, 1.2, true) + house(310, 540, 1.05, true) +
      person(440, 540, 0.95, C.navy) +
      coins(540, 540, 5, 1.0) + drop +
      arrow(625, 450, 0.7, 'up', C.red) +
      flag('ph', 1090, 350, 0.8, 237.5),
  };
};
