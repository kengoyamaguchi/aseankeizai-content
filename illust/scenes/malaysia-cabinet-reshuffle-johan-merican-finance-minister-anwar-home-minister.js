module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, person, doc, stamp, flag} = L;
  return {
    sun: [1040, 130, 46],
    body: hills(440) + ground(520) +
      skyline('my', 860, 520, 0.8) +
      bank(220, 520, 1) +
      person(470, 520, 1, C.navy) + person(550, 520, 1, '#5B6B85') +
      doc(680, 470, 0.9, -6, 5) + stamp(760, 440, 0.8) +
      flag('my', 1090, 330, 0.8, 237.5),
  };
};
