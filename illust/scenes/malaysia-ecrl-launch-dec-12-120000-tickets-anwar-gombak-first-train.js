module.exports = (L, a) => {
  const {C, skyline, train, track, person, doc, flag, clouds, ground, hills, palm, coins} = L;
  return {
    sun: [1060, 130, 46],
    body: hills(420) + ground(500) + clouds([[620, 150, 1], [860, 220, 0.8]]) +
      skyline('my', 800, 500, 0.8, '#CBD5E1') +
      track(500) + train(70, 500, 1.0, 3) + palm(1080, 500, 0.9) +
      person(640, 615, 0.8, C.navy) + person(700, 615, 0.78, C.gold) + person(760, 615, 0.8, C.red) +
      doc(930, 612, 0.55, 0, 4) + flag('my', 1010, 300, 0.9, 222),
  };
};
