module.exports = (L, a) => {
  const {C, g, sea, ground, hills, clouds, floor, skyline, bank, board, arrow, coins, doc, stamp, gavel, rack, phone, person, shop, factory, parcel, magnifier, barrier, warn, cship, flag, safe} = L;
  const scr = `<circle cx="0" cy="-10" r="30" fill="none" stroke="${C.gray}" stroke-width="8" stroke-dasharray="30 18"/>`;
  const shield = g(610, 400, 1.5, `<path d="M0 -90 L70 -64 V-6 C70 44 34 74 0 90 C-34 74 -70 44 -70 -6 V-64 Z" fill="${C.navy}"/><path d="M-32 0 L-8 26 L36 -26" fill="none" stroke="${C.gold}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`);
  return { sun: [1080, 120, 44], body: floor(540) + phone(230, 370, 1.4, scr) + warn(390, 310, 0.8) + shield + coins(790, 555, 6, 1.3) + person(910, 580, 1.4, C.blue) + person(1000, 580, 1.4, C.teal) + flag('ph', 1090, 320, 0.95, 232) };
};
