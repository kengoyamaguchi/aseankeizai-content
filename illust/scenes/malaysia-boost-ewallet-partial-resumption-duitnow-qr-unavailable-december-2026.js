module.exports = (L, a) => { const { C } = L;
const cell = (x, y) => `<rect x="${x}" y="${y}" width="14" height="14" fill="${C.navy}"/>`;
const scr = [[-34,-60],[-18,-60],[-34,-44],[20,-60],[4,-44],[20,-28],[-34,-12],[-2,-12],[-18,-28],[20,4],[-34,4],[4,20]].map(p => cell(p[0], p[1])).join('');
return {
  body: L.skyline('my', 170, 520, 0.9, '#C5D0C0') + L.floor(520)
    + L.phone(480, 400, 1.2, scr) + L.barrier(620, 520, 220) + L.shop(960, 520, 1, C.blue) + L.coins(330, 560, 4, 1),
}; };
