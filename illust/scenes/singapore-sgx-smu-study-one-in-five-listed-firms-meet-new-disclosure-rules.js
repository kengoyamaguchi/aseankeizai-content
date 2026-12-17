module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, doc, magnifier, pie, bars} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(520) + ground(520) + skyline('sg', 1000, 520, 0.7, '#CBD5E1') +
      bank(170, 520, 0.95) +
      doc(470, 300, 0.85, -5, 5, [1, 3]) +
      magnifier(470, 420, 0.75) +
      pie(720, 320, 70, 0.2, C.red) +
      bars(600, 520, 170, [0.85, 0.45, 0.12], [C.navy, C.blue, C.gray], 150),
  };
};
