module.exports = (L, a) => {
  const {C, floor, skyline, bank, doc, stamp, coins, tag, flag} = L;
  return {
    body: skyline('id', 1010, 520, 0.9, '#CBD5E1') + floor(520) +
      bank(220, 520, 1.0) + doc(490, 470, 0.9, -6, 6, [1, 4]) + stamp(600, 330, 0.75) +
      coins(690, 520, 3, 0.9) + coins(760, 520, 5, 0.9) +
      flag('id', 850, 300, 0.8, 275),
  };
};
