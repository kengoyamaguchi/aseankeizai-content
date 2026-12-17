module.exports = (L, a) => {
  const {C, hills, ground, skyline, doc, stamp, phone, person, flag} = L;
  const screen = '<rect x="-42" y="-84" width="84" height="40" rx="8" fill="' + C.blue + '"/>' +
    '<circle cx="24" cy="-64" r="8" fill="' + C.gold + '"/>' +
    [0, 1, 2].map(i => '<rect x="-42" y="' + (-32 + i * 30) + '" width="84" height="22" rx="5" fill="#E1E8F0"/><circle cx="-28" cy="' + (-21 + i * 30) + '" r="7" fill="' + [C.teal, C.gold, C.red][i] + '"/>').join('') +
    '<rect x="-42" y="64" width="84" height="22" rx="10" fill="' + C.navy + '"/>';
  return {
    sun: [1060, 130, 54],
    body: hills(470) + skyline('my', 930, 540, 0.95, '#CBD5E1') + ground(540) +
      doc(150, 540, 1.1, -6, 5, [1]) + doc(300, 540, 1.1, 4, 5, [2]) +
      phone(520, 408, 1.1, screen) +
      stamp(700, 540, 1.1) + person(800, 540, 1.1, C.navy) +
      flag('my', 1090, 330, 0.8, 210),
  };
};
