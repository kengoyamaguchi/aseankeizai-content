module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag} = L;
  const spikes = [[-34,-30],[-12,-34],[12,-34],[34,-30],[-44,-10],[-20,-12],[4,-12],[28,-12],[46,-10],[-36,10],[-12,12],[12,12],[36,10],[-20,28],[6,30],[26,26]].map(([x,y]) => `<path d="M${x-7} ${y+6} L${x} ${y-8} L${x+7} ${y+6} Z" fill="#6E8A3A"/>`).join('');
  const durian = (x, y, s) => g(x, y, s, `<rect x="-5" y="-66" width="10" height="24" fill="#8A6B45"/><ellipse cx="0" cy="0" rx="58" ry="46" fill="#93AD4E"/>${spikes}`);
  const mango = (x, y, s) => g(x, y, s, `<path d="M-30 6 C-34 -24 -4 -38 18 -26 C40 -14 36 20 10 26 C-10 30 -28 24 -30 6 Z" fill="${C.gold}"/><path d="M14 -28 q12 -16 26 -12 q-8 14 -26 12 Z" fill="${C.dgreen}"/>`);
  const crate = `<g><rect x="90" y="470" width="350" height="90" fill="#C9A06B"/><path d="M90 500 H440 M90 530 H440" stroke="#9E7A4C" stroke-width="5"/></g>`;
  return { sun: [1080, 120, 46], body: sea(400, [[640, 560, 80], [820, 590, 90], [1020, 550, 70]]) + `<path d="M0 420 L560 420 C540 480 580 560 560 630 L0 630 Z" fill="#B9C3B0"/>` + durian(165, 430, 1) + durian(285, 430, 1) + mango(390, 446, 1.1) + crate + cship(850, 470, 1.05, 1) + bars(600, 330, 210, [0.5, 0.71, 0.86, 1], [C.blue, C.blue, C.blue, C.red], 170) + clouds([[980, 200, 0.8]]) };
};
