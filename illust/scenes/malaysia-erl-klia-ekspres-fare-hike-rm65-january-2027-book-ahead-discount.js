module.exports = (L, a) => {
  const {C, g} = L;
  const {sea, ground, hills, floor, clouds, skyline, blocks, bank, board, arrow, coins, bars, note, doc, gavel, stamp, phone, person, factory, parcel, magnifier, warn, env, tag, crane, plane, cship, train, track, palm, stall, shop, house, safe, tower, signal, flag} = L;
  const tr = `<g><rect x="90" y="526" width="1020" height="8" fill="#6B7686"/><path d="M130 516 L130 430 C130 418 140 410 152 410 L700 410 C760 410 800 450 826 516 Z" fill="#F7F4EE"/><path d="M130 480 H812 L826 516 H130 Z" fill="${C.teal}"/>` + [0,1,2,3,4,5].map(i => `<rect x="${160+i*88}" y="430" width="66" height="34" rx="6" fill="${C.navy}"/>`).join('') + `<path d="M700 430 L724 430 C752 434 770 450 780 464 L700 464 Z" fill="${C.navy}"/>` + [200,330,520,650].map(x => `<circle cx="${x}" cy="520" r="11" fill="#3A4656"/>`).join('') + `</g>`;
  return { sun: [1080, 120, 46], body: clouds([[640, 130, 0.8]]) + hills(470) + skyline('my', 960, 470, 0.95, '#B9C7BC') + ground(470, '#B9C3B0') + tr + plane(660, 250, 1.3) + arrow(845, 575, 0.6, 'up', C.red) + coins(910, 585, 4, 1) + coins(990, 585, 7, 1) + flag('my', 1085, 340, 0.9, 144) };
};
