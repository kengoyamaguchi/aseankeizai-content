module.exports = (L, a) => {
  const {C, hills, ground, blocks, crane, coins, bars, flag} = L;
  return {
    sun: [1090, 125, 40],
    body: hills(450) + ground(500) +
      blocks(120, 500, [[0, 70, 200], [80, 60, 150], [150, 80, 240]], '#A3ADC4') +
      crane(470, 500, 1.1, C.navy) +
      coins(600, 500, 6, 1) + coins(680, 500, 4, 1) +
      bars(790, 470, 250, [0.3, 0.5, 0.75, 1.0], [C.navy, C.navy, C.navy, C.red], 200) +
      flag('vn', 1095, 300, 0.8, 250),
  };
};
