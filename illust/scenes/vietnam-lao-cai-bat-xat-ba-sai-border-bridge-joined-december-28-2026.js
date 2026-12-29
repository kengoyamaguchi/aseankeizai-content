module.exports = (L, a) => {
  const {C, hills, flag, g} = L;
  const cab = x => [60, 100, 140, 180].map(d => `<path d="M${x} 262 L${x - d} 360 M${x} 262 L${x + d} 360" stroke="${C.navy}" stroke-width="3"/>`).join('');
  const tw = x => `<rect x="${x - 13}" y="250" width="26" height="110" fill="#E9E2D2" stroke="${C.navy}" stroke-width="3"/><rect x="${x - 20}" y="376" width="40" height="150" fill="#B5BDCB"/>`;
  const truck = (x, c) => `<g transform="translate(${x},358)"><rect x="0" y="-44" width="70" height="36" fill="${c}"/><path d="M74 -8 V-34 H92 L102 -20 V-8 Z" fill="${C.navy}"/><circle cx="18" cy="-4" r="8" fill="#333F55"/><circle cx="56" cy="-4" r="8" fill="#333F55"/><circle cx="88" cy="-4" r="8" fill="#333F55"/></g>`;
  const body = hills(400, '#A8B9C9') + `<rect x="0" y="420" width="1200" height="210" fill="#C98F6B"/><path d="M0 376 H215 C225 450 180 540 150 630 H0 Z" fill="#8DAE74"/><path d="M1200 376 H985 C975 450 1020 540 1050 630 H1200 Z" fill="#7C9F64"/><path d="M330 500 h90 M560 560 h110 M800 500 h80 M400 600 h80 M740 600 h100" stroke="#E3B898" stroke-width="5" stroke-linecap="round"/>` + tw(410) + tw(790) + cab(410) + cab(790) + `<rect x="150" y="358" width="900" height="20" fill="${C.navy}"/><rect x="592" y="352" width="16" height="32" fill="${C.gold}"/>`;
  return { sun: [600, 130, 46], body: body };
};
