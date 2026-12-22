module.exports = (L, a) => {
  const {C, hills, ground, palm, doc, stamp, crane, flag} = L;
  return {
    sun: [1050, 130, 50],
    body: hills(420) + ground(490, C.green) +
      palm(80, 490, 1) + palm(230, 490, 0.8) +
      doc(480, 300, 1, -5, 5, [1]) + stamp(580, 270, 0.9) +
      crane(760, 490, 1) +
      flag('id', 1080, 300, 0.8, 237.5),
  };
};
