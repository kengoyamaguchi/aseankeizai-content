module.exports = (L, a) => {
  const {C, hills, ground, clouds, blocks, palm, plane, person, flag} = L;
  return {
    sun: [1080, 120, 42],
    body: clouds([[620, 150, 0.8]]) + hills(440) + ground(480, '#E8D3A6') +
      blocks(290, 480, [[0, 110, 170], [120, 90, 120]], '#F4F1EA') +
      palm(170, 480, 1) + palm(560, 480, 0.85) +
      plane(760, 230, 1.2) + plane(950, 340, 0.75) + person(660, 480, 1, C.teal) +
      flag('vn', 1060, 280, 1, 200),
  };
};
