module.exports = (L, a) => {
  const {C, hills, ground, pump, flag, car, arrow} = L;
  return {
    sun: [1000, 120, 50],
    body: hills(470) + ground(540) +
      pump(260, 540, 1.3) + pump(520, 540, 1.3) + flag('th', 690, 330, 1, 210) +
      car(880, 540, 1.0, C.red) + arrow(1100, 300, 0.8, 'down', '#3E9C6A'),
  };
};
