module.exports = (L, a) => {
  const {C, floor, car, arrow, charger, stamp, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: floor(540) +
      car(210, 540, 1.2, C.gray) + arrow(450, 420, 0.7, 'right', C.red) +
      car(740, 540, 1.2, C.teal, true) + charger(950, 540, 1.1) +
      stamp(740, 330, 0.9) + flag('th', 1070, 330, 0.9, 233),
  };
};
