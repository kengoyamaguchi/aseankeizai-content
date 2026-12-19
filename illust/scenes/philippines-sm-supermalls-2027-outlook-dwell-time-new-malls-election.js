module.exports = (L, a) => {
  const {C, hills, ground, shop, person, palm, bars, flag} = L;
  return {
    sun: [1110, 130, 40],
    body: hills(450, '#C9BFA8') + ground(500, '#D8C9A6') +
      shop(100, 500, 1.4, C.red) + shop(270, 500, 1.4, C.navy) +
      person(470, 500, 1.0, C.teal) + person(530, 500, 0.9, C.gold) + person(590, 500, 1.0, C.red) +
      bars(700, 500, 180, [0.6, 0.66], [C.navy, C.red], 220) +
      palm(950, 500, 0.9) + flag('ph', 1060, 300, 0.8, 250),
  };
};
