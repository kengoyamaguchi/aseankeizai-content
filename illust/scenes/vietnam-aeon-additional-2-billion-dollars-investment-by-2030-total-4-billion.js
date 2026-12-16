module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, person, parcel, coins, flag, clouds} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) + clouds([[640, 150, 0.9]]) +
      skyline('vn', 860, 540, 0.8) +
      shop(110, 540, 1.4, C.teal) +
      shop(330, 540, 1.1, C.gold) +
      person(530, 540, 0.95, C.navy) +
      parcel(660, 512, 1.1, C.gold) +
      coins(790, 540, 5, 1.1) +
      flag('vn', 1080, 330, 0.8, 262.5),
  };
};
