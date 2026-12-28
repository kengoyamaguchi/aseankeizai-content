module.exports = (L, a) => { const { C } = L; let p = ''; for (let i = 0; i < 10; i++) p += L.person(440 + i * 52, 550, 0.95, i < 9 ? C.navy : '#B8C2D0'); return {
  sun: [640, 170, 46],
  body: L.skyline('vn', 1080, 550, 0.85, '#D3DBE5') + L.floor(550) + L.bank(220, 550, 1.2) + p
    + L.doc(790, 370, 0.95, 5, 5, [1]) + L.arrow(960, 290, 0.7, 'down', C.red),
}; };
