module.exports = (L, a) => ({
  sun: [1060, 140, 58], body: L.sea(430, [[560, 580, 70], [900, 590, 90], [1080, 550, 60]]) + '<rect x="0" y="420" width="500" height="210" fill="#B5BDCB"/>' + L.crane(160, 440, 0.95) + L.crane(390, 440, 0.95, L.C.navy) + [[225,440],[292,440],[225,402]].map(([x, y], i) => '<rect x="' + x + '" y="' + (y - 34) + '" width="62" height="34" rx="3" fill="' + [L.C.red, L.C.teal, L.C.gold][i] + '"/>').join('') + L.cship(820, 500, 1, -1),
});
