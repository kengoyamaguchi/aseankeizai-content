module.exports = (L, a) => {
  const {C, floor, shop, stall, person, parcel, arrow, flag, skyline} = L;
  return {
    sun: [1100, 130, 36],
    body: floor(540) + skyline('ph', 170, 540, 0.9) +
      shop(330, 540, 1.4, C.red) + stall(620, 540, 1.0, C.gold) +
      person(760, 540, 1.0, C.blue) + parcel(840, 512, 0.8) +
      arrow(860, 260, 0.8, 'down', C.red) +
      flag('ph', 1010, 330, 0.9, 233),
  };
};
