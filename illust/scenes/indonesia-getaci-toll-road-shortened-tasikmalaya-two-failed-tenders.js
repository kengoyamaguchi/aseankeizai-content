module.exports = (L, a) => {
  const {C, hills, ground, clouds, car, barrier, doc, coins, flag} = L;
  return {
    sun: [1040, 120, 46],
    body: hills(450, '#A8B9C9') + ground(540) + clouds([[600, 150, 0.8]]) +
      car(260, 540, 1.0, C.navy) + car(520, 540, 1.0, C.red) + barrier(700, 480, 130) +
      doc(900, 520, 0.9, -3, 5, [2]) + coins(1030, 540, 4, 1.0) + flag('id', 1100, 300, 0.8, 300),
  };
};
