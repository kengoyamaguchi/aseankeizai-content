module.exports = (L, a) => {
  const {C, g, hills, ground, blocks, tower, flag, plane, palm} = L;
  return {
    sun: [1060, 120, 50],
    body: hills(420) + ground(500, '#9DB88A') + ground(540, '#8E96A8') +
      g(0, 0, 1, '<path d="M0 585 H1200" stroke="#F7F4EE" stroke-width="5" stroke-dasharray="40 30"/>') +
      blocks(120, 540, [[0, 150, 120], [160, 100, 70]], '#A3ADC4') + tower(420, 540, 0.9) + flag('vn', 650, 340, 1, 200) +
      plane(850, 220, 1.2) + palm(1100, 540, 1),
  };
};
