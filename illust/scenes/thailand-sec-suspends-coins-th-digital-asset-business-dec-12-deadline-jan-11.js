module.exports = (L, a) => {
  const {C, skyline, bank, barrier, coins, person, flag, clouds, ground, hills} = L;
  return {
    sun: [1080, 120, 40],
    body: hills(430) + ground(520) + clouds([[620, 140, 0.9]]) +
      skyline('th', 900, 520, 0.7, '#CBD5E1') +
      bank(260, 520, 0.9) + barrier(430, 416, 220) +
      coins(720, 520, 4, 1) + person(800, 520, 0.85, C.navy) +
      flag('th', 1060, 330, 0.9, 211),
  };
};
