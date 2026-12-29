module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  const sack = (x, y) => g(x, y, 1, `<path d="M-34 0 C-44 -40 -30 -66 -12 -72 L12 -72 C30 -66 44 -40 34 0 Z" fill="#C2A77E"/><path d="M-14 -72 L-18 -88 L18 -88 L14 -72 Z" fill="#A88B60"/><path d="M-14 -72 H14" stroke="${C.navy}" stroke-width="4"/>`);
  return { body: skyline('id', 150, 530, 0.95, '#CBD5E1') + floor(530) + bank(400, 520, 1.1) + candles(580, 190, 260, 170, [[0.4, 0.55], [0.55, 0.45], [0.45, 0.62], [0.62, 0.5], [0.5, 0.6]]) + doc(680, 510, 0.7, -5, 4) + coins(860, 520, 5, 1.1) + sack(970, 520) + flag('id', 1080, 330, 1, 200) };
};
