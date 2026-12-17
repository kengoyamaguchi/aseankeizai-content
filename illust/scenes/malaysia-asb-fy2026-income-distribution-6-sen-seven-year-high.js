module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, coins, person, sprout, house, flag} = L;
  // 地面 y=530。旗は y=310, s=0.8 → pole=275。sprout は足元 y+40s=530 → y=490
  return {
    sun: [1080, 120, 46],
    body: hills(460, '#A8B9C9') + ground(530) +
      skyline('my', 900, 530, 0.85, '#C5D0C0') +
      bank(230, 530, 0.9) +
      coins(450, 530, 5, 1.0) + coins(530, 530, 7, 1.0) +
      sprout(620, 490, 1.0) +
      person(720, 530, 0.95, C.navy) + person(790, 530, 0.95, C.teal) +
      flag('my', 1080, 310, 0.8, 275),
  };
};
