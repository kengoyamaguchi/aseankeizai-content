module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, person, thermo, arrow, parcel, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) +
      skyline('ph', 80, 540, 0.8) +
      shop(420, 540, 1.0, C.teal) +
      person(650, 540, 0.95, C.navy) + person(705, 540, 0.8, C.red) +
      thermo(820, 470, 1.0, 0.8) +
      arrow(920, 300, 0.8, 'down', C.red) +
      parcel(760, 540, 0.8) +
      flag('ph', 1060, 340, 0.7, 286),
  };
};
