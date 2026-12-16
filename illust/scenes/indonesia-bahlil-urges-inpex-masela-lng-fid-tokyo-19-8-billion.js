module.exports = (L, a) => {
  const {C, hills, sea, flng, lng, doc, stamp, plane, clouds} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(400) + sea(420, [[200, 560, 60], [700, 590, 70], [1000, 470, 50]]) +
      clouds([[620, 140, 0.9]]) +
      plane(820, 170, 0.9) +
      flng(110, 480, 1) +
      lng(640, 530, 0.9) +
      doc(1020, 330, 0.8, -6, 4, [1]) +
      stamp(1090, 330, 0.9),
  };
};
