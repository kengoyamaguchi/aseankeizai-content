module.exports = (L, a) => {
  const {C, g, hills, ground, house, car, arrow, flag} = L;
  const cyl = (x, col) => g(x, 540, 1, `<rect x="-22" y="-86" width="44" height="86" rx="14" fill="${col}"/><rect x="-8" y="-100" width="16" height="16" rx="3" fill="#4A5568"/><rect x="-22" y="-50" width="44" height="8" fill="#FFFFFF" opacity="0.5"/>`);
  return {
    sun: [1090, 130, 44],
    body: hills(450) + ground(540) +
      house(220, 540, 1.0, true) +
      cyl(430, C.teal) + cyl(490, C.blue) + cyl(550, C.teal) +
      car(720, 540, 1.0, C.navy) +
      arrow(880, 300, 0.8, 'down', C.teal) +
      flag('id', 1020, 330, 0.8, 262),
  };
};
