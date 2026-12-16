module.exports = (L, a) => {
  const {C, hills, ground, solar, turbine, pylon, bars, arrow} = L;
  return {
    sun: [1080, 120, 46],
    body: hills(450) + ground(540) +
      solar(110, 520, 200) + turbine(420, 540, 1) +
      pylon(600, 540, 0.8) +
      bars(780, 540, 180, [0.9, 0.5, 0.37], [C.gray, C.gray, C.teal], 220) +
      arrow(1060, 330, 0.7, 'down', C.teal),
  };
};
