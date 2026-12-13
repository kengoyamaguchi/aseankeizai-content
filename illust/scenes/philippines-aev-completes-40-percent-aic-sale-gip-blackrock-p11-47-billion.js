module.exports = (L, a) => {
  const {C, hills, ground, plane, tower, pie, skyline, flag, clouds} = L;
  return {
    sun: [1090, 120, 40],
    body: hills(450) + ground(520) + clouds([[700, 130, 0.8]]) +
      skyline('ph', 980, 520, 0.8, '#CBD5E1') +
      plane(330, 190, 1) + tower(560, 520, 0.9) +
      pie(790, 300, 85, 0.4, C.gold) +
      flag('ph', 100, 330, 0.9, 211),
  };
};
