module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('th', 1030, 540, 0.85, '#D6C9B0') + L.floor(540)
    + L.safe(230, 540, 1.3) + L.coins(410, 540, 9, 1.05) + L.coins(490, 540, 3, 1.05)
    + L.doc(640, 480, 1.1, -4, 6, [1, 4]) + L.person(790, 540, 1.1, C.navy) + L.sprout(890, 540, 0.9),
}; };
