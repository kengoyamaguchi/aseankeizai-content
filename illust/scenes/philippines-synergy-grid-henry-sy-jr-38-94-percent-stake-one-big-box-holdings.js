module.exports = (L, a) => {
  const {C, hills, ground, pylon, wire, doc, pie, route, blocks} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(440, '#C9D6C4') + ground(520) + pylon(120, 540, 1.1) + pylon(330, 540, 1.1) +
      pie(570, 330, 85, 0.39, C.red) + route([[670, 310], [760, 240], [850, 300]], C.navy, true) +
      blocks(910, 540, [[0, 80, 200], [90, 90, 150]], C.navy) + doc(765, 500, 1.0, 3, 5, [1]),
  };
};
