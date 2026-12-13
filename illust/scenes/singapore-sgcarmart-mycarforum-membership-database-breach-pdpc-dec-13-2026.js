module.exports = (L, a) => {
  const {C, floor, skyline, car, rack, warn, magnifier} = L;
  return {
    body: skyline('sg', 930, 530, 0.7, '#C5D0DC') + floor(530) +
      car(230, 530, 1.3, C.blue) + rack(540, 530, 1) +
      warn(700, 330, 0.9) + magnifier(840, 200, 0.9),
  };
};
