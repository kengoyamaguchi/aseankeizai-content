module.exports = (L, a) => {
  const {C, floor, blocks, bank, doc, magnifier, coins, flag} = L;
  return {
    sun: [1090, 120, 40],
    body: blocks(990, 540, [[0, 70, 200], [80, 60, 150], [150, 50, 230]], '#D3DBE5') + floor(540) +
      bank(260, 540, 1.05) +
      doc(530, 480, 0.9, -5, 6, [2, 4]) +
      magnifier(640, 330, 0.7) +
      coins(760, 540, 6, 0.9) + coins(840, 540, 3, 0.9) +
      flag('vn', 900, 300, 0.75, 320),
  };
};
