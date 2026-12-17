module.exports = (L, a) => {
  const {C, floor, skyline, crane, chip, doc, turbine} = L;
  return {
    sun: [1090, 110, 44],
    body: skyline('sg', 240, 540, 1.0, '#CBD5E1') + floor(540) +
      crane(560, 540, 1.0, C.red) +
      chip(690, 540, 1.0, C.navy) +
      doc(895, 514, 0.85, 0, 5) +
      turbine(1060, 540, 1.0),
  };
};
