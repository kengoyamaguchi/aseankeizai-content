module.exports = (L, a) => {
  const {C, hills, ground, skyline, plane, rack, warn, magnifier, phone, signal, person, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) +
      skyline('sg', 930, 540, 0.65) +
      plane(620, 160, 0.9) +
      rack(110, 540, 1) +
      warn(380, 330, 1) +
      magnifier(560, 360, 0.9) +
      phone(720, 400, 0.85, signal(0, 0, 28, C.red)) +
      person(820, 540, 0.95, C.navy) +
      flag('sg', 1080, 330, 0.8, 262.5),
  };
};
