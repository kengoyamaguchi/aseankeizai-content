module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, factory, car, plane, doc, stamp, sprout, flag} = L;
  // 地面 y=540。旗は y=330, s=0.8, pole=262.5 → 540
  return {
    sun: [1090, 120, 44],
    body: hills(470) + clouds([[520, 130, 0.9]]) + ground(540) +
      skyline('th', 100, 540, 0.9, '#B9C6D6') +
      factory(350, 540, 0.9, C.gold) +
      car(610, 540, 1, C.red, true) +
      plane(820, 190, 0.9) +
      doc(840, 540, 0.9, -4, 5, [1, 3]) + stamp(960, 540, 0.8) +
      flag('th', 1090, 330, 0.8, 262.5),
  };
};
