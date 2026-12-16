module.exports = (L, a) => {
  const {C, hills, ground, blocks, route, coins, solar, turbine} = L;
  return {
    sun: [1080, 120, 44],
    body: hills(450) + ground(540) +
      blocks(90, 540, [[0, 60, 160], [70, 50, 120], [130, 70, 190]], '#A3ADC4') +
      route([[330, 300], [450, 200], [570, 300]], C.navy) +
      coins(450, 540, 4, 0.9) +
      solar(640, 520, 180) + turbine(980, 540, 1),
  };
};
