module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag} = L;
  const wh = (x, y, s) => g(x, y, s, `<path d="M0 -120 L120 -156 L240 -120 V0 H0 Z" fill="#E4E0D6"/><path d="M-8 -118 L120 -158 L248 -118" fill="none" stroke="${C.navy}" stroke-width="10"/>` + [18, 92, 166].map(d => `<rect x="${d}" y="-76" width="56" height="76" fill="#8A94A3"/><path d="M${d} -56 h56 M${d} -38 h56 M${d} -20 h56" stroke="#6B7686" stroke-width="3"/>`).join(''));
  return { body: skyline('sg', 1000, 530, 0.8, '#CBD5E1') + floor(530) + wh(90, 530, 1.05) + wh(380, 530, 1.05) + parcel(670, 505, 0.85) + parcel(735, 505, 0.85, '#B98A5A') + doc(820, 400, 0.8, -4, 5) + stamp(860, 350, 0.8) + flag('sg', 1095, 330, 1, 200) };
};
