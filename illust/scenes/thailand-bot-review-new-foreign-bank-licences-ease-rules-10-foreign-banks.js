module.exports = (L, a) => {
  const {C, floor, skyline, bank, doc, magnifier, flag, person} = L;
  return {
    sun: [1090, 120, 42],
    body: skyline('th', 1030, 540, 0.85, '#D3DBE5') + floor(540) +
      bank(250, 540, 1.1) +
      bank(560, 540, 0.62, '#D6CEBE') +
      doc(800, 517, 0.75, -4, 5) +
      magnifier(870, 410, 0.7) +
      person(680, 540, 0.85, C.navy) +
      flag('th', 980, 300, 0.8, 300),
  };
};
