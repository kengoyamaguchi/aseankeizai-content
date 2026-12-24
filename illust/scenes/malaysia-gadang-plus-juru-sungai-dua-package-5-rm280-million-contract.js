module.exports = (L, a) => {
  const {C, hills, ground, crane, car, doc, stamp, flag, palm} = L;
  return {
    sun: [1060, 140, 44],
    body: hills(480) + ground(480) +
      L.g(0, 0, 1, '<rect x="0" y="520" width="1200" height="60" fill="#6B7280"/><rect x="0" y="547" width="1200" height="6" fill="#F8FAFC" stroke-dasharray="40 30"/>') +
      crane(160, 480, 0.9, C.gold) +
      car(560, 520, 1, C.blue) + car(820, 520, 1, C.red) +
      doc(380, 280, 1, -6, 5, [1]) + stamp(330, 400, 0.9) +
      palm(1000, 480, 0.9) +
      flag('my', 1090, 290, 0.75, 253),
  };
};
