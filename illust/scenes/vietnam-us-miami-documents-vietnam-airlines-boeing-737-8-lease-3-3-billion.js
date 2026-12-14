module.exports = (L, a) => {
  const {C, hills, ground, skyline, flag, doc, plane} = L;
  return {
    sun: [1090, 140, 46],
    body: hills(450) + skyline('vn', 190, 530, 0.9, '#D6C9B0') + ground(530) +
      flag('vn', 520, 250, 1, 280) + flag('us', 640, 250, 1, 280) +
      doc(860, 500, 1, -4, 5, [1]) + plane(780, 190, 1.2),
  };
};
