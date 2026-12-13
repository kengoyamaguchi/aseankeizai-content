module.exports = (L, a) => {
  const {C, hills, ground, house, pump, car, doc, stamp, flag, palm} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(450) + ground(500) +
      palm(90, 500, 0.9) + house(230, 500, 1.1, true) +
      pump(450, 500, 1.1) + car(700, 500, 1.0, C.teal) +
      doc(930, 450, 0.8, -4, 5, [1]) + stamp(985, 330, 0.7) +
      flag('my', 1060, 310, 0.9, 211),
  };
};
