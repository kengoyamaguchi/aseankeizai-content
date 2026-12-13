module.exports = (L, a) => {
  const {C, sea, cship, person, doc, stamp, clouds} = L;
  return {
    sun: [1090, 120, 46],
    body: sea(430, [[700, 480, 60], [880, 600, 70], [1060, 470, 50]]) +
      `<path d="M0 470 L560 470 L600 630 L0 630 Z" fill="#C2A77E"/>` +
      clouds([[700, 150, 1]]) +
      person(200, 540, 1.2, C.navy, C.gold) +
      doc(400, 540, 1.1, -5, 4, [0]) + stamp(470, 545, 0.8) +
      cship(900, 545, 0.95, 1),
  };
};
