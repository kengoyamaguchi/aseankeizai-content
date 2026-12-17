module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, doc, stamp, merge, flag, pylon, wire, blocks} = L;
  return {
    sun: [1080, 130, 44],
    body: hills(520) + ground(520) +
      blocks(760, 520, [[0, 70, 150], [80, 60, 110]], '#CBD5E1') +
      gasPlant(70, 520, 1.25) +
      merge([400, 330], [400, 450], [580, 390], C.navy) +
      doc(620, 290, 0.85, -5, 5, [1, 3]) +
      stamp(715, 310, 0.8) +
      pylon(960, 520, 0.85) +
      flag('my', 1080, 300, 0.8, 275),
  };
};
