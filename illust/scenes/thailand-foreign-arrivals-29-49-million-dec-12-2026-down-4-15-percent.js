module.exports = (L, a) => {
  const {C, floor, skyline, plane, palm, person, bars, flag, sea, clouds, parcel} = L;
  return {
    sun: [1080, 120, 42],
    body: clouds([[260, 160, 1], [760, 110, 0.8]]) + plane(520, 240, 1.1) +
      sea(470, [[90, 490, 90], [400, 505, 110]]) + floor(530) + skyline('th', 880, 530, 1.0, '#CBD5E1') +
      palm(130, 540, 1.1) + person(250, 545, 0.95, C.red) + person(320, 545, 0.85, C.gold) +
      parcel(420, 540, 1.0, C.navy) + bars(540, 540, 150, [0.5, 0.6, 0.7, 0.85], [C.navy, C.navy, C.gold, C.gold], 190) +
      flag('th', 1100, 340, 0.9, 175),
  };
};
