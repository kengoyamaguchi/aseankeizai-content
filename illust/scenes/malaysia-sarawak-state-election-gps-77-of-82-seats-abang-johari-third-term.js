module.exports = (L, a) => {
  const {C, hills, ground, flag, blocks, palm, person, bars, stamp, floor} = L;
  return {
    sun: [1060, 130, 44],
    body: hills(440) + ground(470, C.green) +
      palm(80, 470, 0.9) +
      blocks(230, 470, [[0, 90, 170, '#B8C7B4'], [100, 70, 110, '#C9D3C5'], [180, 90, 210, '#B8C7B4']], '#B8C7B4') +
      bars(560, 470, 300, [0.95, 0.06, 0.03, 0.03], [C.navy, C.red, C.gold, C.gray], 230) +
      person(980, 470, 1, C.navy) + person(1050, 470, 1, C.teal) +
      flag('my', 880, 250, 0.9, 220),
  };
};
