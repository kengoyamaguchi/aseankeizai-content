module.exports = (L, a) => {
  const {C, hills, sea, lng, clouds, g} = L;
  // 洋上の井戸元プラットフォーム（炎なし：記事は定常フレアリングをしないため）
  const plat = (x, y, s) => g(x, y, s,
    `<g stroke="#55606B" stroke-width="8"><path d="M40 0 V60 M160 0 V60 M100 0 V60"/></g>` +
    `<path d="M0 0 L200 0 L190 22 L10 22 Z" fill="#4C5B70"/><rect x="0" y="0" width="200" height="6" fill="${C.red}"/>` +
    `<g fill="#C9D1DC"><rect x="20" y="-44" width="70" height="44"/><rect x="100" y="-30" width="50" height="30"/></g>` +
    `<path d="M30 -22 h50" stroke="#8D97A8" stroke-width="3"/>` +
    `<rect x="110" y="-48" width="70" height="10" fill="${C.navy}" transform="rotate(-8 145 -43)"/>` +
    `<path d="M170 -30 V-90" stroke="#55606B" stroke-width="4"/><g fill="#F7F4EE" stroke="#8D97A8" stroke-width="2"><path d="M170 -90 L170 -128 L178 -92 Z"/><path d="M170 -90 L203 -72 L175 -86 Z"/><path d="M170 -90 L137 -72 L165 -86 Z"/></g>`);
  return {
    sun: [1070, 130, 44],
    body: hills(400) + sea(420, [[220, 590, 60], [700, 600, 70], [1000, 480, 50]]) +
      clouds([[600, 150, 0.9], [880, 210, 0.7]]) +
      plat(80, 500, 1.1) +
      plat(380, 480, 0.85) +
      plat(620, 470, 0.7) +
      lng(820, 560, 0.75),
  };
};
