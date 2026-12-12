module.exports = (L, a) => {
  const {C, hills, ground, clouds, blocks, house, person, flag, g} = L;
  const pine = (x, y, s) => g(x, y, s, '<rect x="-6" y="-30" width="12" height="30" fill="#7A5C43"/><polygon points="0,-150 -42,-40 42,-40" fill="#2F6B52"/><polygon points="0,-110 -52,-20 52,-20" fill="#3C7F62"/>');
  return {
    sun: [1080, 120, 44],
    top: '#EAF1F7', bot: '#F7F3EA',
    body: hills(470, '#C9D6E3') + clouds([[620, 110, 1]]) + ground(540, '#EFF3F6') +
      blocks(300, 540, [[0, 90, 230, C.navy], [90, 110, 300, C.deep], [200, 90, 240, C.navy]], C.navy) +
      house(760, 540, 1.0, true) + house(880, 540, 0.9, true) +
      pine(660, 540, 0.9) + pine(990, 540, 1.0) +
      flag('ph', 1060, 330, 0.8, 262.5),
  };
};
