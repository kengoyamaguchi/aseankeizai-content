module.exports = (L, a) => {
  const {C, hills, ground, skyline, rack, brain, phone, bars, signal, person, flag, clouds} = L;
  return {
    sun: [1070, 130, 46],
    body: hills(450) + ground(540) + clouds([[700, 150, 0.9]]) +
      skyline('vn', 900, 540, 0.85) +
      rack(90, 540, 1) + rack(200, 540, 1) +
      brain(470, 270, 1) +
      phone(650, 420, 1.0, signal(0, 0, 30, C.teal)) +
      bars(320, 540, 100, [0.43, 0.85], [C.navy, C.teal], 200) +
      person(500, 540, 0.95, C.navy) +
      flag('vn', 1090, 340, 0.8, 250),
  };
};
