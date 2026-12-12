module.exports = (L, a) => {
  const {C, floor, car, arrow, charger, coins, flag, doc, stamp} = L;
  // 床 y=540。旗は y=330, s=1, pole=210 → 540
  return {
    sun: [1080, 120, 44],
    body: floor(540) +
      car(190, 540, 1.0, '#8D97A8') +
      arrow(420, 440, 0.5, 'right', C.red) +
      charger(560, 540, 1.0) +
      car(860, 540, 1.15, C.teal, true) +
      flag('th', 1075, 330, 1, 210),
  };
};
