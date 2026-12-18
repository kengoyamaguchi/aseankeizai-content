module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, person, parcel, coins, flag} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(520) + ground(520) + skyline('id', 120, 520, 0.8, '#CBD5E1') +
      shop(330, 520, 1.1, C.blue) + shop(620, 520, 1.1, C.teal) +
      person(560, 520, 0.9, C.navy) +
      parcel(860, 520, 0.9, '#D9C4A0') + coins(960, 520, 4, 0.8) +
      flag('id', 1080, 300, 0.8, 275),
  };
};
