module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag} = L;
  const nosmoke = g(480, 400, 1, `<circle cx="0" cy="0" r="92" fill="#F7F4EE" stroke="${C.red}" stroke-width="18"/><rect x="-54" y="-9" width="84" height="18" fill="#FFFFFF" stroke="${C.navy}" stroke-width="3"/><rect x="30" y="-9" width="22" height="18" fill="${C.gold}"/><path d="M44 -20 q-10 -14 2 -26 q10 -10 0 -20" fill="none" stroke="#8A94A3" stroke-width="6" stroke-linecap="round"/><path d="M-62 -62 L62 62" stroke="${C.red}" stroke-width="18"/>`);
  return { sun: [1080, 120, 46], body: clouds([[600, 130, 0.9]]) + skyline('vn', 190, 530, 0.95, '#CBD5E1') + floor(530) + plane(800, 220, 1.5) + nosmoke + doc(680, 505, 0.8, -4, 5) + gavel(850, 420, 0.75) + coins(980, 520, 7, 1.1) + flag('vn', 1085, 330, 1, 200) };
};
