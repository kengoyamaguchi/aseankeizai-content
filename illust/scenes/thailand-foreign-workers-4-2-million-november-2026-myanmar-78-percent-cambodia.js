module.exports = (L, a) => { const { C } = L;
const cols = [C.navy, C.navy, C.navy, C.navy, C.teal, C.gold];
return {
  sun: [1090, 120, 46],
  body: L.ground(490, '#D8CDB6') + L.factory(130, 490, 1.15)
    + cols.map((c, i) => L.person(430 + i * 78, 570, 1.1, c, C.gold)).join('')
    + L.doc(960, 340, 0.85, 5, 5) + L.stamp(1050, 350, 0.8) + L.flag('th', 1000, 420, 0.8, 87),
}; };
