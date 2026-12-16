module.exports = (L, a) => {
  const {C, hills, ground, bank, person, coins, safe, skyline, flag} = L;
  return {
    sun: [1060, 120, 46],
    body: hills(450, '#A8B9C9') + ground(540) +
      bank(250, 540, 1.0) + person(470, 540, 0.95, C.navy) + coins(580, 540, 6, 1.0) +
      safe(720, 540, 0.8) + skyline('my', 930, 540, 0.9) + flag('my', 1090, 310, 0.8, 287.5),
  };
};
