module.exports = (L, a) => {
  const {C, hills, ground, stall, thermo, magnifier, warn, person} = L;
  // 地面 y=540。市場の屋台、価格を示す温度計、点検の虫めがね、注意標識
  return {
    sun: [1090, 130, 44],
    body: hills(470) + ground(540) +
      stall(180, 540, 1.1, C.red) +
      stall(420, 540, 1.0, C.gold) +
      person(600, 540, 0.95, C.navy) +
      thermo(710, 500, 1, 0.85) +
      magnifier(860, 380, 1.0) +
      warn(1040, 540, 1.0),
  };
};
