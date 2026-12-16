module.exports = (L, a) => {
  const {C, floor, skyline, gavel, chip, doc, factory} = L;
  return {
    body: skyline('sg', 980, 540, 0.9, '#CBD5E1') + floor(540) +
      factory(110, 540, 0.9) +
      chip(450, 466, 0.85) +
      gavel(680, 398, 1) +
      doc(860, 540, 0.85, 6, 5),
  };
};
