module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag} = L;
  const bottle = (x, c, b) => g(x, 531, 1, `<path d="M-32 0 V-140 C-32 -168 -13 -172 -13 -196 V-234 H13 V-196 C13 -172 32 -168 32 -140 V0 Z" fill="${c}"/><rect x="-32" y="-110" width="64" height="60" fill="#F7F4EE"/><rect x="-17" y="-246" width="34" height="16" fill="${C.navy}"/><rect x="-9" y="-250" width="18" height="70" fill="${b}" stroke="#F7F4EE" stroke-width="2"/>`);
  return { body: skyline('id', 160, 530, 0.95, '#CBD5E1') + floor(530) + bottle(370, '#5F8C57', C.blue) + bottle(480, '#B98A4A', '#E08A3C') + bottle(590, '#7D5A48', '#7A4FA0') + doc(750, 505, 1, -4, 5) + stamp(800, 440, 0.8) + magnifier(920, 420, 0.9) + flag('id', 1080, 330, 1, 200) };
};
