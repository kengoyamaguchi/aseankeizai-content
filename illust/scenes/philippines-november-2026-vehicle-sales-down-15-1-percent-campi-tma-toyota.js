module.exports = (L, a) => {
  const {C, ground, skyline, car, bars, arrow, flag} = L;
  return {
    body: skyline('ph', 120, 500, 1, '#CBD5E1') + ground(500) +
      car(370, 500, 1, C.blue) + car(640, 500, 0.9, C.red) +
      bars(800, 500, 200, [0.9, 0.88, 0.72], [C.navy, C.navy, C.red], 200) +
      arrow(860, 200, 0.6, 'down', C.red) + flag('ph', 1060, 290, 0.75, 280),
  };
};
