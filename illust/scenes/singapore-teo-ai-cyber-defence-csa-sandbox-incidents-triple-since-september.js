module.exports = (L, a) => {
  const {C, skyline, rack, brain, warn, person, flag, clouds, ground, hills} = L;
  return {
    sun: [1080, 120, 40],
    body: hills(430) + ground(520) + clouds([[640, 130, 0.9]]) +
      skyline('sg', 640, 520, 0.8, '#CBD5E1') +
      rack(150, 520, 1.1) + rack(270, 520, 1.1) +
      brain(580, 260, 0.9) + warn(960, 470, 0.6) +
      person(470, 520, 0.9, C.navy) +
      flag('sg', 1040, 330, 0.9, 211),
  };
};
