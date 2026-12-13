module.exports = (L, a) => {
  const {C, floor, skyline, shop, stall, parcel, person, coins, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('vn', 960, 530, 1.0, '#CBD5E1') + floor(530) +
      shop(200, 545, 1.0, C.red) + stall(380, 545, 0.95, C.gold) +
      parcel(520, 545, 1.0, C.red) + parcel(600, 545, 0.85, C.gold) +
      person(700, 545, 0.9, C.navy) + coins(790, 545, 4, 0.9) +
      flag('vn', 1090, 340, 0.9, 175),
  };
};
