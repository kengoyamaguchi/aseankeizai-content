module.exports = (L, a) => {
  const {C, hills, ground, palm, blocks, plane, person, flag} = L;
  return {
    sun: [700, 110, 46],
    body: hills(520, '#A8C4C9') + ground(520, '#C9B68A') +
      palm(80, 520, 1.0) +
      blocks(220, 520, [[0, 300, 110, '#A3ADC4'], [300, 120, 80, '#B5BDCB']], '#A3ADC4') +
      plane(560, 230, 1.2) + plane(900, 150, 0.8) +
      person(790, 520, 0.9, C.navy) + person(850, 520, 0.9, C.red) + person(910, 520, 0.9, C.teal) +
      flag('vn', 1060, 300, 0.8, 275),
  };
};
