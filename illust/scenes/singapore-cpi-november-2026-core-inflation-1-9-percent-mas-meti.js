module.exports = (L, a) => {
  const {C, floor, skyline, thermo, car, plane, shop, arrow, flag} = L;
  return {
    body: skyline('sg', 900, 540, 1, '#CBD5E1') + floor(540) +
      thermo(200, 500, 1.1, 0.72) + arrow(330, 260, 0.7, 'up', C.red) +
      car(470, 540, 1, C.blue) + shop(640, 540, 0.9, C.teal) +
      plane(760, 170, 0.8) + flag('sg', 1060, 340, 0.8, 250),
  };
};
