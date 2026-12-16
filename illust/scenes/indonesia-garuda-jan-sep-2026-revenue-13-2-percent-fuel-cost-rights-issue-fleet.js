module.exports = (L, a) => {
  const {C, floor, skyline, plane, coins, doc, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('id', 230, 540, 1.1, '#CBD5E1') + floor(540) +
      plane(700, 190, 1.3) + plane(560, 330, 0.7) +
      coins(780, 540, 5, 0.9) +
      doc(900, 512, 0.9, 0, 5) +
      flag('id', 1090, 330, 0.9, 233),
  };
};
