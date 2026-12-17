module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, board, bulb, parcel, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(520) + ground(520) + skyline('th', 900, 520, 0.9, '#CBD5E1') +
      factory(70, 520, 1.1, C.gold) +
      board(460, 200, 320, 210, [0.35, 0.3, 0.38, 0.45, 0.5], C.navy, {dash: [0.6], dcol: C.red}) +
      parcel(380, 520, 0.9, '#D9C4A0') +
      bulb(830, 300, 0.7) +
      flag('th', 1100, 300, 0.8, 275),
  };
};
