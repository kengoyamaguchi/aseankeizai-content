module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag, pylon, wire, bulb, chip, rack, gasPlant, barrier, route, car} = L;
  const steps = [0, 1, 2].map(i => `<rect x="${600 + i * 130}" y="${470 - i * 60}" width="130" height="${60 + i * 60}" fill="${['#A3ADC4', C.teal, C.navy][i]}"/>`).join('');
  return { body: skyline('my', 160, 530, 0.95, '#C5D0C0') + floor(530) + safe(430, 520, 1.25) + steps + coins(665, 459, 3, 0.9) + coins(795, 399, 5, 0.9) + coins(925, 339, 8, 0.9) + person(290, 530, 1.15, C.gold) + flag('my', 1080, 330, 1, 200) };
};
