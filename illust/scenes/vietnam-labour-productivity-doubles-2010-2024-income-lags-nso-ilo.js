module.exports = (L, a) => {
  const {C, hills, ground, factory, person, bars, flag} = L;
  // 地面 y=540。旗は y=330, s=0.8, pole=262.5 → 540
  return {
    sun: [1090, 130, 44],
    body: hills(470) + ground(540) +
      factory(100, 540, 1.15, C.gold) +
      person(450, 540, 1.1, C.navy) + person(520, 540, 1.1, C.teal) +
      bars(640, 540, 300, [0.45, 0.95, 0.4, 0.62], [C.blue, C.blue, C.gold, C.gold], 220) +
      flag('vn', 1040, 330, 0.8, 262.5),
  };
};
