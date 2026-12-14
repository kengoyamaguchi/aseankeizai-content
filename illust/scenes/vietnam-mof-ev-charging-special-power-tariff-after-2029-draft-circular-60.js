module.exports = (L, a) => {
  const {C, hills, ground, charger, car, pylon, doc, warn, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(470) + ground(530) + pylon(820, 530, 0.85) +
      charger(170, 530, 1.1) + car(430, 530, 1.25, C.teal, true) +
      doc(870, 230, 1, -6, 5) + warn(1050, 530, 0.9) + flag('vn', 640, 330, 0.8, 250),
  };
};
