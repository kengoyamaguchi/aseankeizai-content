module.exports = (L, a) => {
  const {C, hills, ground, pylon, wire, thermo, bess, bulb, flag} = L;
  return {
    sun: [880, 140, 70],
    top: '#F7EAD6', bot: '#EFD2A8',
    body: hills(450) + ground(540) +
      pylon(140, 540, 1) + pylon(400, 540, 1) +
      wire([140, 330], [400, 330], 30) +
      thermo(570, 360, 0.9, 0.8) +
      bess(660, 540, 0.9) +
      bulb(940, 330, 0.8) +
      flag('ph', 1080, 330, 0.8, 262.5),
  };
};
