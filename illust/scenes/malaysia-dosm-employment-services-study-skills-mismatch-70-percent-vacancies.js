module.exports = (L, a) => {
  const {C, floor, skyline, doc, person, magnifier, bars, chip} = L;
  return {
    body: skyline('my', 1070, 540, 0.8, '#D3DBCF') + floor(540) +
      doc(200, 490, 1.0, -4, 6, [1]) +
      magnifier(300, 300, 0.7) +
      bars(450, 520, 260, [0.78, 0.74, 0.48], [C.red, C.navy, C.teal], 220) +
      person(800, 540, 1, C.navy) + person(870, 540, 1, C.gold) +
      chip(900, 250, 0.55),
  };
};
