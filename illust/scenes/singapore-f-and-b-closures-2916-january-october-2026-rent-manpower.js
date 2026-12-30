module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag} = L;
  const shut = (x) => `<g><rect x="${x+14}" y="438" width="102" height="84" fill="#8A94A3"/>` + [0,1,2,3,4].map(i => `<path d="M${x+14} ${454+i*15} h102" stroke="#6B7686" stroke-width="3"/>`).join('') + `</g>`;
  const table = (x) => `<g><rect x="${x-34}" y="488" width="68" height="8" rx="3" fill="${C.navy}"/><rect x="${x-4}" y="496" width="8" height="54" fill="${C.navy}"/><rect x="${x-20}" y="548" width="40" height="6" fill="${C.navy}"/></g>`;
  return { body: skyline('sg', 1010, 525, 0.9, '#CBD5E1') + floor(525) + shop(130, 525, 1.35, C.red) + shut(130) + shop(340, 525, 1.35, C.gold) + shop(550, 525, 1.35, C.teal) + shut(550) + table(760) + table(850) + person(410, 580, 0.9, C.navy) + flag('sg', 1090, 325, 1, 200) };
};
