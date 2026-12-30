module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag} = L;
  const pit = `<g><ellipse cx="420" cy="500" rx="270" ry="58" fill="#D9A86E"/><ellipse cx="420" cy="508" rx="205" ry="43" fill="#C79058"/><ellipse cx="420" cy="515" rx="142" ry="29" fill="#B27944"/><ellipse cx="420" cy="520" rx="80" ry="15" fill="#8F5D33"/></g>`;
  const truck = (x, y, s) => g(x, y, s, `<path d="M-70 -30 L-60 -74 L30 -74 L40 -30 Z" fill="${C.gold}"/><path d="M-56 -74 C-40 -98 0 -98 22 -74 Z" fill="#B5652F"/><rect x="42" y="-66" width="40" height="42" rx="5" fill="${C.gold}"/><rect x="54" y="-60" width="22" height="18" fill="#CFE0EE"/><circle cx="-38" cy="-16" r="18" fill="#3A4656"/><circle cx="56" cy="-16" r="18" fill="#3A4656"/>`);
  const ore = (x, y, c) => g(x, y, 1, `<path d="M-34 0 L-26 -30 L4 -42 L34 -22 L38 0 Z" fill="${c}"/>`);
  return { sun: [1080, 120, 46], body: clouds([[700, 140, 0.8]]) + hills(440, '#8FA58B') + ground(440, '#B9C79A') + pit + truck(760, 520, 1.1) + ore(890, 560, '#B5652F') + ore(960, 566, C.gold) + doc(590, 330, 0.6, -5, 4) + flag('ph', 1080, 320, 0.9, 133) };
};
