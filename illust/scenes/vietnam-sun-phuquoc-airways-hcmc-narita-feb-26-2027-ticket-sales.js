module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, route, person, parcel, flag, clouds} = L;
  return {
    sun: [1090, 110, 40],
    body: clouds([[880, 160, 0.8], [320, 120, 0.6]]) + skyline('vn', 180, 470, 0.9, '#CBD5E1') + hills(470) + ground(470) +
      route([[230, 360], [400, 220], [520, 230]], C.navy) + plane(620, 210, 1.5) +
      person(800, 470, 1, C.navy) + parcel(880, 447.6, 0.8, C.gold) + flag('vn', 1040, 300, 0.9, 189),
  };
};
