module.exports = (L, a) => {
  const {C, hills, ground, blocks, shop, person, palm, parcel, flag} = L;
  return {
    sun: [1080, 130, 40],
    body: hills(440) + ground(540) +
      blocks(90, 540, [[0, 120, 230], [130, 100, 180]], C.navy) +
      shop(420, 540, 1.6, C.gold) +
      person(730, 540, 1, C.red) + person(790, 540, 0.95, C.teal) +
      parcel(860, 540, 0.9, C.gold) +
      palm(960, 540, 1) +
      flag('ph', 1040, 330, 0.8, 262),
  };
};
