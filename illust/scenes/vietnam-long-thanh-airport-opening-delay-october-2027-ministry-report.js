module.exports = (L, a) => {
  const {C, hills, ground, blocks, plane, doc, stamp, person, flag, clouds} = L;
  return {
    sun: [1080, 120, 42],
    body: hills(460) + ground(540) + clouds([[700, 120, 0.8]]) +
      blocks(120, 540, [[0, 260, 120, C.teal], [270, 140, 90]], '#C9D3DF') +
      plane(560, 230, 0.9) +
      doc(820, 300, 0.9, 5, 5, [2]) +
      person(640, 540, 0.9, C.navy) +
      flag('vn', 1010, 350, 0.8, 237),
  };
};
