module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, tag, bars, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(520) + ground(520) + skyline('th', 900, 520, 0.95, '#CBD5E1') +
      bank(200, 520, 1.1) +
      tag(520, 230, 1.1, -8) +
      bars(560, 520, 220, [0.62, 0.6, 0.65], [C.navy, C.navy, C.navy], 200) +
      flag('th', 1100, 330, 0.8, 237),
  };
};
