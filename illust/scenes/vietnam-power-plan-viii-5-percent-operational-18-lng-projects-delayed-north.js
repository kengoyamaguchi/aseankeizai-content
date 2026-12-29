module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, pylon, wire, bolt, factory, flag, g} = L;
  const site = x => g(x, 540, 1, `<rect x="0" y="-96" width="120" height="96" fill="none" stroke="#8C9BB3" stroke-width="5" stroke-dasharray="12 9"/><path d="M24 -96 V-150 H48 V-96 M72 -96 V-150 H96 V-96" fill="none" stroke="#8C9BB3" stroke-width="5" stroke-dasharray="12 9"/>`);
  return { sun: [1090, 110, 40], body: hills(460, '#A8B9C9') + ground(460, C.green) + ground(540, '#B9B2A5') + Array.from({length: 20}, (_, i) => bolt(110 + i * 45, 170, 0.8, i < 1)).join('') + gasPlant(70, 540, 1.15) + site(250) + site(410) + pylon(640, 540, 1) + wire([702, 390], [900, 430], 20) + factory(880, 540, 1.1, '#5B6B85') + flag('vn', 1090, 330, 0.95, 221) };
};
