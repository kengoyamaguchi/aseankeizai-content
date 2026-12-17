module.exports = (L, a) => {
  const {C, floor, skyline, tower, env, doc, stamp, person, flag} = L;
  return {
    sun: [1090, 120, 42],
    body: skyline('th', 1030, 540, 0.85, '#D3DBE5') + floor(540) +
      tower(250, 540, 1.0) +
      doc(520, 517, 0.8, -4, 5, [1]) +
      stamp(600, 470, 0.8) +
      person(660, 540, 0.9, C.navy) +
      env(760, 330, 0.8),
  };
};
