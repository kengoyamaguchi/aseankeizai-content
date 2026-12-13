module.exports = (L, a) => {
  const {C, floor, bank, skyline, coins, flag, route} = L;
  return {
    sun: [1060, 120, 46],
    body: floor(530) + bank(300, 530, 1.0) + skyline('id', 700, 530, 0.9, '#CBD5E1') +
      coins(980, 530, 4, 0.9) + flag('id', 1100, 360, 0.9, 189) +
      route([[300, 230], [560, 110], [880, 250]], C.navy, true),
  };
};
