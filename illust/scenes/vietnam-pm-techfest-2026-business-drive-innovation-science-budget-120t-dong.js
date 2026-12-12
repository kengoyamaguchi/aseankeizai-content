module.exports = (L, a) => {
  const {C, ground, hills, clouds, rack, person, bars, sprout, skyline} = L;
  return {
    sun: [1090, 130, 46],
    body: hills(470) + clouds([[620, 130, 1]]) + ground(540) +
      rack(190, 540, 1.0) +
      person(360, 540, 1, C.teal) + person(425, 540, 1, C.navy) +
      bars(540, 540, 230, [0.62, 0.8], [C.navy, C.gold], 250) +
      sprout(830, 492, 1.0) +
      skyline('vn', 1020, 540, 0.75, '#CBD5E1'),
  };
};
