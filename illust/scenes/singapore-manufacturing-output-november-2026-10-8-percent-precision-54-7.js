module.exports = (L, a) => {
  const {C, skyline, floor, factory, bars, arrow, chip} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('sg', 1000, 540, 0.95, '#C9D3E0') + floor(540) +
      factory(90, 540, 1.3, '#E9B44C') + chip(480, 400, 1.3) +
      bars(620, 540, 300, [0.35, 0.5, 0.88], [C.navy, C.navy, C.red], 290) + arrow(570, 200, 0.7, 'up', C.teal),
  };
};
