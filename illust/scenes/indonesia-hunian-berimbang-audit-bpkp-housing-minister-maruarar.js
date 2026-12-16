module.exports = (L, a) => {
  const {C, hills, ground, blocks, house, doc, magnifier, flag} = L;
  return {
    sun: [1060, 130, 50],
    body: hills(450) + blocks(480, 540, [[0, 70, 200], [90, 70, 260], [180, 70, 160]], '#A3ADC4') + ground(540) +
      house(200, 540, 1.2, true) + house(360, 540, 1.0) +
      doc(790, 300, 1, -5, 5, [1, 3]) + magnifier(940, 340, 1) + flag('id', 1100, 360, 0.7, 257),
  };
};
