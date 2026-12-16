module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, pump, safe, coins, bank, flag} = L;
  return {
    sun: [900, 120, 48],
    body: hills(440, '#A8B9C9') + ground(540) +
      gasPlant(150, 540, 1.3) + pump(420, 540, 1.0) + safe(640, 540, 0.85) +
      coins(780, 540, 6, 1.0) + bank(960, 540, 0.8) + flag('my', 1110, 180, 0.75, 480),
  };
};
