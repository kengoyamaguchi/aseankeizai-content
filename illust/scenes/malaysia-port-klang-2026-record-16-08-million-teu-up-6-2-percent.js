module.exports = (L, a) => ({
  sun: [1080, 130, 52], body: L.skyline('my', 170, 420, 0.7, '#B9C7B9') + L.sea(420, [[140, 590, 80], [560, 600, 90], [420, 560, 50]]) + '<rect x="700" y="410" width="500" height="220" fill="#B5BDCB"/>' + L.crane(820, 440, 1) + L.crane(960, 440, 1, L.C.navy) + [[1010,540],[1076,540],[1010,502],[1076,502],[1010,464]].map(([x, y], i) => '<rect x="' + x + '" y="' + y + '" width="62" height="34" rx="3" fill="' + [L.C.red, L.C.teal, L.C.gold, L.C.navy, L.C.red][i] + '"/>').join('') + L.cship(400, 500, 1, 1),
});
