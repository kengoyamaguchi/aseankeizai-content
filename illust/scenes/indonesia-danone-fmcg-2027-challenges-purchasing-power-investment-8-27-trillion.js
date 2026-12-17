module.exports = (L, a) => {
  const {C, floor, skyline, shop, parcel, coins, thermo, person, factory} = L;
  return {
    sun: [1090, 120, 40],
    body: skyline('id', 1060, 540, 0.85, '#D3DBE5') + floor(540) +
      factory(110, 540, 1.0, '#9FB7D3') +
      shop(330, 540, 1.0, C.teal) +
      parcel(530, 512, 0.9) +
      person(620, 540, 0.95, C.navy) +
      coins(720, 540, 3, 0.9) +
      thermo(850, 470, 0.9, 0.75),
  };
};
