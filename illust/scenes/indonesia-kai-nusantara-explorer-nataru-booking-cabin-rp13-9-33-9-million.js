module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, track, train, palm, person, flag} = L;
  return {
    sun: [1080, 120, 44],
    body: hills(430) + ground(520) + clouds([[600, 150, 0.9]]) +
      skyline('id', 150, 520, 0.8, '#CBD5E1') +
      track(520) + train(330, 520, 1.0, 2) +
      palm(840, 520, 0.8) + person(960, 520, 0.85, C.navy) +
      flag('id', 1070, 330, 0.9, 211),
  };
};
