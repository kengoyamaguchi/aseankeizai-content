module.exports = (L, a) => {
  const {C, hills, ground, clouds, car, palm, skyline, flag, g} = L;
  const road = g(0, 0, 1, '<rect x="0" y="545" width="1200" height="50" fill="#5B6472"/><path d="M0 570 H1200" stroke="#F3E9D2" stroke-width="4" stroke-dasharray="36 28"/>');
  return {
    sun: [1060, 130, 46],
    body: hills(450) + ground(530) + clouds([[600, 150, 0.9], [820, 110, 0.7]]) +
      skyline('id', 760, 530, 0.8, '#CBD5E1') + palm(120, 530, 0.9) + palm(980, 530, 0.8) +
      road + car(260, 590, 1.0, C.red) + car(520, 590, 1.0, C.navy) + car(780, 590, 0.9, C.gold) +
      flag('id', 1060, 340, 0.9, 211),
  };
};
