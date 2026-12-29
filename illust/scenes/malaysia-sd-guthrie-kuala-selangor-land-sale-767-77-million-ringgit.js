module.exports = (L, a) => {
  const {C, skyline, ground, palm, factory, doc, stamp, flag, g} = L;
  const plot = g(0, 0, 1, `<path d="M90 585 L170 460 L560 460 L560 585 Z" fill="#7C9F64"/><path d="M560 585 L560 460 L1020 460 L1110 585 Z" fill="#C9B68A"/><path d="M90 585 L170 460 L1020 460 L1110 585 Z" fill="none" stroke="${C.red}" stroke-width="5" stroke-dasharray="16 10"/>`);
  return { sun: [1080, 110, 46], body: skyline('my', 940, 430, 0.7, '#C5D0C0') + ground(430, C.green) + plot + palm(210, 570, 0.95) + palm(330, 570, 0.95) + palm(450, 570, 0.95) + factory(620, 560, 1.15) + factory(830, 560, 1) + doc(560, 330, 0.95, -5, 5) + stamp(640, 300, 0.8) + flag('my', 1105, 290, 0.9, 155) };
};
