module.exports = (L, a) => {
  const {C, hills, sea, clouds, cship} = L;
  return {
    sun: [1040, 130, 52],
    body: hills(430, '#A8B9C9') + clouds([[620, 150, 0.9], [900, 200, 0.7]]) +
      sea(430, [[100, 590, 120], [480, 600, 140], [820, 610, 110], [1000, 580, 120]]) +
      cship(300, 500, 1.0, 1) + cship(620, 430, 0.45, 1) + cship(880, 540, 0.85, -1),
  };
};
