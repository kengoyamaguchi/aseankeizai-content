module.exports = (L, a) => {
  const {C, hills, ground, clouds, skyline, gavel, doc, person, flag, bank} = L;
  return {
    sun: [1080, 120, 40],
    body: hills(430) + ground(520) + clouds([[620, 150, 0.9]]) +
      skyline('th', 860, 520, 0.7, '#CBD5E1') +
      bank(230, 520, 0.9) + gavel(470, 440, 1.1) +
      person(580, 520, 0.85, C.navy) + person(650, 520, 0.85, C.red) +
      doc(660, 330, 0.9, 0, 4, [1]) + flag('th', 1070, 330, 0.9, 211),
  };
};
