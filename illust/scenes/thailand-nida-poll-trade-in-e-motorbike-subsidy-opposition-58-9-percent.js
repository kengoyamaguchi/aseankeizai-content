module.exports = (L, a) => {
  const {C, ground, skyline, car, person, pie, doc, clouds} = L;
  return {
    sun: [1090, 130, 46],
    body: ground(500) + skyline('th', 100, 500, 1.0, '#C5D0C0') +
      car(440, 500, 1.15, C.gray) + car(740, 500, 1.15, C.teal, true) +
      person(960, 500, 1.0, C.navy) + person(1050, 500, 1.0, C.red, '#FFFFFF') +
      pie(430, 270, 70, 0.59, C.red) + doc(650, 300, 0.8, -4, 4, [1]),
  };
};
