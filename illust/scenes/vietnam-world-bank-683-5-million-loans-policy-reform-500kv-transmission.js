module.exports = (L, a) => {
  const {C, ground, hills, pylon, wire, turbine, solar, bank, flag} = L;
  return {
    body: hills(490) + ground(490) + bank(130, 490, 0.9) +
      pylon(420, 490, 1) + pylon(640, 490, 1) + wire([440, 300], [660, 300], 30) +
      turbine(820, 490, 0.9) + solar(900, 490, 120) + flag('vn', 1070, 300, 0.7, 271),
  };
};
