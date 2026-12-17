module.exports = (L, a) => {
  const {C, hills, ground, stall, person, parcel, arrow, thermo, sprout, flag, clouds} = L;
  return {
    sun: [1080, 120, 40],
    top: '#F4EEE2', bot: '#EADBC0',
    body: clouds([[700, 150, 1]]) + hills(430) + ground(540, '#D9C9A6') +
      sprout(140, 540, 1.1) + sprout(230, 540, 0.9) +
      parcel(360, 540, 1.1, C.gold) + parcel(450, 540, 0.95, C.gold) +
      stall(640, 540, 1.0, C.red) + person(800, 540, 0.9, C.navy) +
      thermo(930, 540, 1.0, 0.85) + arrow(1030, 330, 1.0, 'up', C.red) +
      flag('id', 1080, 360, 0.8, 225),
  };
};
