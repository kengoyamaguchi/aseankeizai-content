module.exports = (L, a) => {
  const {C, hills, ground, skyline, blocks, house, doc, warn, palm} = L;
  return {
    sun: [1080, 130, 40],
    body: hills(450) + ground(520) +
      skyline('th', 1040, 520, 0.8, '#D8CBB4') +
      blocks(120, 520, [[0, 120, 230, '#A3ADC4'], [130, 90, 150, '#B8C2D6']], '#A3ADC4') +
      house(470, 520, 1, true) + palm(630, 520, 0.8) +
      doc(780, 470, 1.1, -4, 6, [2]) + warn(930, 300, 0.9),
  };
};
