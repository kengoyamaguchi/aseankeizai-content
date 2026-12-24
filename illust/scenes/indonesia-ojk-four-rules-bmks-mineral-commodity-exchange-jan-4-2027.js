module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, bell, doc, candles, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(510) + ground(510) + skyline('id', 880, 510, 0.9, '#CBD5E1') +
      bank(200, 510, 1.1) +
      bell(480, 300, 1) +
      doc(620, 230, 0.9, 5, 5, [1, 3]) +
      L.g(0, 0, 1, '<path d="M690 510 L760 450 L830 510 Z" fill="#6B7280"/><path d="M740 510 L790 470 L850 510 Z" fill="#9CA3AF"/>') +
      flag('id', 1090, 320, 0.8, 237),
  };
};
