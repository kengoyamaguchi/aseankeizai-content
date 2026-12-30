module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag} = L;
  const sack = (x, y, s) => g(x, y, s, `<path d="M-32 0 C-40 -36 -36 -70 -26 -88 L26 -88 C36 -70 40 -36 32 0 Z" fill="#F7F4EE" stroke="#C9B68A" stroke-width="3"/><path d="M-26 -88 L-30 -100 L30 -100 L26 -88 Z" fill="${C.gold}"/><path d="M0 -24 V-62 M0 -36 q-14 -4 -16 -18 M0 -36 q14 -4 16 -18 M0 -50 q-12 -4 -13 -15 M0 -50 q12 -4 13 -15" stroke="${C.gold}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
  const shelf = `<g><rect x="330" y="190" width="480" height="340" fill="#E9E3D6"/><rect x="330" y="190" width="14" height="340" fill="${C.navy}"/><rect x="796" y="190" width="14" height="340" fill="${C.navy}"/>` + [300, 410, 520].map(y => `<rect x="330" y="${y}" width="480" height="12" fill="${C.navy}"/>`).join('') + `</g>`;
  return { body: skyline('id', 170, 530, 0.95, '#CBD5E1') + floor(530) + shelf + sack(400, 410, 0.9) + person(880, 530, 1.15, C.blue) + person(960, 530, 1.15, C.red) + flag('id', 1070, 330, 1, 200) };
};
