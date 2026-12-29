module.exports = (L, a) => {
  const {C, skyline, floor, person, doc, stamp, flag, g} = L;
  const chair = (x, c) => g(x, 540, 1, `<rect x="-42" y="-170" width="84" height="110" rx="16" fill="${c}"/><rect x="-52" y="-72" width="104" height="24" rx="10" fill="${c}"/><rect x="-44" y="-50" width="10" height="50" fill="#5B6B85"/><rect x="34" y="-50" width="10" height="50" fill="#5B6B85"/>`);
  return { sun: [1090, 120, 42], body: skyline('my', 1000, 540, 1, '#C5D0C0') + floor(540) + chair(150, '#A9B4C6') + person(150, 540, 1.25, C.navy) + chair(320, '#A9B4C6') + person(320, 540, 1.25, C.gold) + chair(490, '#C9D1DC') + doc(690, 480, 1.1, -5, 6, [2]) + stamp(780, 440, 0.95) + flag('my', 870, 300, 0.9, 267) };
};
