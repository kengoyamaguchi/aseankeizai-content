module.exports = (L, a) => {
  const {C, hills, ground, blocks, crane, doc, stamp, coins, safe} = L;
  return {
    sun: [1090, 125, 40],
    body: hills(450) + ground(530) +
      blocks(80, 530, [[0, 70, 200], [80, 60, 150], [150, 80, 240]], '#A3ADC4') +
      crane(400, 530, 1.1, C.navy) + doc(620, 500, 1, -5, 5, [0, 2]) + stamp(790, 390, 0.9) +
      coins(900, 530, 6, 1) + safe(1060, 530, 1),
  };
};
