module.exports = (L, a) => {
  const {C, hills, ground, blocks, palm, car, crane, plane, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + ground(530) +
      blocks(60, 530, [[0, 70, 220], [80, 60, 160], [150, 80, 260]], '#A3ADC4') +
      palm(380, 530, 1) + car(640, 530, 1, C.navy) + crane(1020, 530, 1.1, C.navy) +
      plane(820, 180, 1.1) + flag('th', 1100, 250, 1, 280),
  };
};
