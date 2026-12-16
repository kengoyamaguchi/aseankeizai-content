module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, bars, parcel, arrow} = L;
  return {
    body: hills(450) + ground(540) +
      skyline('sg', 260, 540, 0.75) +
      plane(620, 190, 1.2) +
      bars(640, 540, 140, [0.87, 0.85], [C.gray, C.navy], 200) +
      parcel(900, 540, 1) + arrow(1060, 420, 0.6, 'down', C.red),
  };
};
