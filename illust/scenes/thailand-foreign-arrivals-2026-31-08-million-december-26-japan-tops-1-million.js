module.exports = (L, a) => {
  const {C, skyline, ground, sea, palm, plane, person, bars, g, flag} = L;
  const bag = (x, c) => g(x, 545, 1, `<rect x="-20" y="-52" width="40" height="46" rx="6" fill="${c}"/><path d="M-9 -52 V-72 H9 V-52" fill="none" stroke="#5B6B85" stroke-width="5"/><circle cx="-12" cy="-3" r="4" fill="${C.navy}"/><circle cx="12" cy="-3" r="4" fill="${C.navy}"/>`);
  return { sun: [1080, 120, 48], body: skyline('th', 330, 460, 0.95, '#D6C9B0') + ground(460, '#D9C79C') + ground(545, '#B9A47A') + plane(720, 170, 1.1) + palm(80, 545, 1.1) + person(220, 545, 1.05, C.navy) + bag(270, C.red) + person(350, 545, 1.05, C.teal) + bag(400, C.gold) + person(480, 545, 1.05, C.red) + bag(530, C.navy) + bars(760, 545, 280, [0.95, 0.91], [C.navy, C.red], 250) + flag('th', 1090, 330, 0.95, 226) };
};
