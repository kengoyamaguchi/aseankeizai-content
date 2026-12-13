module.exports = (L, a) => {
  const {C, hills, ground, clouds, factory, pylon, wire, person, flag, sprout} = L;
  return {
    sun: [1060, 130, 46],
    body: hills(450) + ground(530) + clouds([[620, 150, 0.9], [860, 110, 0.7]]) +
      pylon(110, 530, 0.8) + factory(230, 530, 1.1) + factory(520, 530, 0.85) +
      sprout(760, 530, 1.1) + person(860, 530, 0.9, C.navy, C.gold) +
      flag('vn', 1040, 340, 0.9, 211),
  };
};
