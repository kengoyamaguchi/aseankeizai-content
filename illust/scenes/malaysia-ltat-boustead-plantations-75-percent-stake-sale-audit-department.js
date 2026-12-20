module.exports = (L, a) => {
  const {C, hills, ground, palm, doc, magnifier, bank, flag} = L;
  return {
    sun: [1080, 120, 40],
    body: hills(450) + ground(540) +
      palm(110, 540, 1.1) + palm(260, 540, 0.9) +
      bank(470, 540, 0.9) +
      doc(700, 280, 0.9, -5, 5, [2]) +
      magnifier(820, 330, 1.0) +
      flag('my', 1040, 340, 0.8, 250),
  };
};
