module.exports = (L, a) => {
  const {C, hills, ground, skyline, car, charger} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + skyline('my', 1010, 530, 0.8, '#D6C9B0') + ground(530) +
      car(150, 530, 1, C.navy) + car(410, 530, 1, C.red) + car(670, 530, 1, C.teal, true) + charger(850, 530, 1),
  };
};
