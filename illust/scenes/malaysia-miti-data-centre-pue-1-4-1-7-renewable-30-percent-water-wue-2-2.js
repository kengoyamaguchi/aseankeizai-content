module.exports = (L, a) => {
  const {C, ground, skyline, rack, solar, turbine, bolt, flag, hills} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(500) + ground(530) + skyline('my', 1000, 530, 0.85, '#CBD5E1') + rack(130, 540, 1.2) + rack(240, 540, 1.2) +
      solar(420, 540, 170) + turbine(700, 540, 1.0) + bolt(480, 220, 1.0, true) +
      flag('my', 820, 330, 0.8, 250),
  };
};
