module.exports = (L, a) => {
  const {C, hills, ground, skyline, pump, car, arrow, tag, parcel} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(520) + ground(520) + skyline('vn', 900, 520, 0.9, '#CBD5E1') +
      pump(160, 520, 1.1) +
      pump(330, 520, 1.1) +
      car(500, 520, 1.0, C.blue) +
      arrow(720, 260, 0.7, 'down', C.red) +
      tag(900, 380, 0.8, -10),
  };
};
