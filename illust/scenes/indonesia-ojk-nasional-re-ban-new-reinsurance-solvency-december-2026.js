module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('id', 1040, 540, 0.95, '#CBD5E1') + L.floor(540)
    + L.bank(210, 540, 0.95) + L.doc(470, 430, 1.1, -5, 6) + L.warn(600, 270, 0.9) + L.safe(720, 530, 1.05) + L.coins(870, 528, 2, 1) + L.flag('id', 930, 340, 0.9, 222),
}; };
