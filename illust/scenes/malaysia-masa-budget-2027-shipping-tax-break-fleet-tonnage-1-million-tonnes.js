module.exports = (L, a) => {
  const {C, sea, floor, cship, crane, coins, flag, arrow, g} = L;
  const quay = '<rect x="0" y="0" width="520" height="70" fill="#DDD0B4"/><rect x="0" y="0" width="520" height="8" fill="#C9B994"/>';
  return {
    sun: [1090, 120, 44],
    body: sea(430, [[120, 480, 90], [560, 510, 100]]) + floor(540) +
      g(690, 470, 1, quay) +
      cship(400, 470, 1.1, 1) +
      crane(770, 470, 1.2, C.red) + crane(890, 470, 1.2, C.red) +
      coins(1000, 470, 4, 0.8) +
      arrow(600, 250, 0.8, 'up', C.green) +
      flag('my', 1070, 300, 0.9, 189),
  };
};
