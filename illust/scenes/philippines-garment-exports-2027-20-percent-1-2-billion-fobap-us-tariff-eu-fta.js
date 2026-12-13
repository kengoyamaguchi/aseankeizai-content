module.exports = (L, a) => {
  const {C, hills, ground, sea, cship, crane, parcel, flag, bars, arrow, tag, person} = L;
  return {
    sun: [1080, 120, 42],
    body: sea(400, [[140, 540, 70], [420, 590, 80], [820, 560, 80], [1060, 600, 70]]) +
      `<rect x="0" y="400" width="520" height="52" fill="#C2A77E"/><rect x="0" y="452" width="520" height="12" fill="#9E8562"/>` +
      crane(180, 400, 1) + parcel(300, 400, 1) + parcel(370, 400, 0.9, '#D8B27C') + person(450, 400, 1, C.navy, '#FFFFFF') +
      cship(840, 470, 0.7, 1) +
      bars(600, 330, 160, [0.7, 0.85], [C.navy, C.green], 160) + arrow(820, 190, 0.6, 'up', '#3E9C6A'),
  };
};
