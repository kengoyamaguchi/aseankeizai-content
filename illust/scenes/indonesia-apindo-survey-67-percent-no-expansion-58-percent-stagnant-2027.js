module.exports = (L, a) => {
  const {C, ground, hills, clouds, skyline, factory, bars, arrow, person} = L;
  return {
    sun: [1090, 130, 46],
    body: hills(470) + clouds([[600, 140, 1]]) + ground(540) +
      factory(70, 540, 1.1, '#E9B44C') +
      person(380, 540, 1, C.navy) + person(440, 540, 1, C.teal) +
      bars(540, 540, 280, [0.9, 0.55, 0.3], [C.navy, C.navy, C.red], 250) +
      arrow(775, 330, 0.5, 'down', C.red) +
      skyline('id', 990, 540, 0.85, '#CBD5E1'),
  };
};
