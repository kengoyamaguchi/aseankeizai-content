module.exports = (L, a) => {
  const {C, hills, ground, house, coins, note, arrow, person, flag, clouds} = L;
  return {
    sun: [1070, 110, 40],
    body: hills(450) + ground(540) + clouds([[560, 130, 0.9]]) +
      house(180, 540, 1.2, true) + house(330, 540, 1.0, true) +
      coins(520, 540, 6, 1.2) +
      person(640, 540, 1, C.navy) +
      note(790, 300, 1.1, -10, C.teal) +
      arrow(940, 400, 0.9, 'up', C.teal) +
      flag('ph', 1100, 320, 0.7, 314),
  };
};
