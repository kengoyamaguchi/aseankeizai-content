module.exports = (L, a) => {
  const {C, ground, hills, house, blocks, crane, doc, flag} = L;
  return {
    body: hills(480) + ground(480) +
      blocks(90, 480, [[0, 90, 220], [100, 80, 170]], '#94A3B8') +
      crane(380, 480, 0.9, C.gold) + house(560, 480, 1, true) + house(720, 480, 1, false) +
      doc(880, 330, 0.9, 6, 5, [1]) + flag('id', 1050, 300, 0.75, 240),
  };
};
