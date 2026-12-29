module.exports = (L, a) => {
  const {C, hills, ground, palm, doc, stamp, magnifier, flag, g} = L;
  const tank = (x, c) => g(x, 545, 1, `<rect x="-65" y="-150" width="130" height="150" rx="10" fill="#E3E0D8"/><rect x="-65" y="-90" width="130" height="90" rx="8" fill="${c}"/><ellipse cx="0" cy="-150" rx="65" ry="16" fill="#CFCBC0"/>`);
  return { sun: [1090, 110, 42], body: hills(450, '#A9BBA9') + ground(450, C.green) + ground(545, '#B9B2A5') + palm(80, 500, 1.2) + palm(200, 500, 0.95) + tank(360, C.gold) + tank(520, '#D98A3D') + doc(760, 500, 1.35, -4, 7, [2, 4]) + magnifier(700, 400, 0.95) + stamp(860, 470, 1.1) + flag('my', 1060, 320, 1, 225) };
};
