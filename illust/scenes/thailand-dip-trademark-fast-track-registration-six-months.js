module.exports = (L, a) => {
  const {C, hills, ground, skyline, doc, stamp, shop, phone, signal, person, flag} = L;
  return {
    sun: [1070, 130, 44],
    body: hills(450) + ground(540) +
      skyline('th', 920, 540, 0.7) +
      doc(260, 360, 1, -4, 5, [0]) +
      stamp(420, 250, 1) +
      shop(520, 540, 1.1, C.gold) +
      phone(790, 400, 0.85, signal(0, 0, 28, C.teal)) +
      person(690, 540, 0.95, C.navy) +
      flag('th', 1080, 330, 0.8, 262.5),
  };
};
