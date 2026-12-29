module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, bank, arrow, coins, note, doc, gavel, stamp, rack, phone, person, factory, parcel, magnifier, warn, env, tag, lng, crane, plane, gasPlant, pylon, turbine, solar, candles, palm, stall, shop, flag} = L;
  const bulk = (x, y) => g(x, y, 1.25, `<path d="M-230 -30 L230 -30 L200 30 L-205 30 Z" fill="${C.navy}"/><path d="M-222 -14 L222 -14 L214 0 L-216 0 Z" fill="${C.red}"/><rect x="-205" y="-110" width="62" height="80" fill="#F7F4EE"/><path d="M-197 -96 H-151 M-197 -76 H-151" stroke="${C.blue}" stroke-width="8"/><rect x="-186" y="-136" width="20" height="26" fill="${C.gold}"/>` + [-90, 0, 90].map(d => `<path d="M${d - 40} -38 C${d - 20} -72 ${d + 20} -72 ${d + 40} -38 Z" fill="#3B4252"/><rect x="${d - 44}" y="-40" width="88" height="10" fill="#8A94A8"/>`).join(''));
  return { body: hills(400) + sea(400, [[150, 590, 80], [420, 610, 70], [820, 600, 90]]) + `<path d="M760 430 L1200 430 L1200 560 L820 560 Z" fill="${C.green}"/>` + bulk(390, 490) + factory(860, 535, 1.1) + pylon(1090, 540, 0.8) + clouds([[640, 160, 0.9]]) };
};
