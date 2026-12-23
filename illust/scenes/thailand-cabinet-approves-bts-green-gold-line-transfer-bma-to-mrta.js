module.exports = (L, a) => {
  const {C, ground, skyline, blocks, train, doc, stamp, flag, g} = L;
  const viaduct = g(0, 0, 1, '<rect x="60" y="400" width="720" height="18" fill="#64748B"/>' +
    [120, 320, 520, 720].map(x => `<rect x="${x}" y="418" width="22" height="82" fill="#94A3B8"/>`).join(''));
  return {
    body: skyline('th', 980, 500, 0.9, '#CBD5E1') + ground(500) + viaduct +
      train(150, 400, 1, 3) + doc(640, 250, 0.8, -6, 5, [1]) + stamp(760, 330, 0.8) +
      flag('th', 1060, 310, 0.75, 253),
  };
};
