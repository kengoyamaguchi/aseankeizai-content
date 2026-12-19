module.exports = (L, a) => {
  const {C, sea, ground, crane, cship, blocks, parcel, flag} = L;
  return {
    sun: [1100, 120, 40],
    body: sea(420, [[150, 450, 60], [400, 470, 50]]) + cship(320, 440, 0.7, 1) + ground(480, '#D8C9A6') +
      crane(560, 480, 0.8) + crane(720, 480, 0.8, C.navy) +
      blocks(860, 480, [[0, 90, 110, C.blue], [100, 80, 80, C.navy]], C.navy) +
      parcel(560, 560, 1, C.gold) + flag('vn', 1080, 260, 0.8, 275),
  };
};
