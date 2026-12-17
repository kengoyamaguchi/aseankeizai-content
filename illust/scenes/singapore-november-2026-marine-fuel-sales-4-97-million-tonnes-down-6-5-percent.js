module.exports = (L, a) => {
  const {C, sea, ground, cship, crane, pump, bars, flag, clouds} = L;
  return {
    sun: [1090, 120, 46],
    body: sea(380, [[480, 520, 180], [820, 500, 140]]) + ground(520) +
      cship(640, 455, 1.0, 1) + crane(330, 520, 1.0, C.navy) + pump(130, 520, 1.0) +
      bars(860, 520, 200, [0.9, 0.62], [C.gold, C.blue], 170) +
      flag('sg', 1100, 340, 0.7, 257),
  };
};
