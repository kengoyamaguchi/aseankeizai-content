module.exports = (L, a) => { const { C } = L; return {
  body: '<rect x="60" y="130" width="1080" height="340" fill="#F3E7D0"/><rect x="60" y="130" width="1080" height="24" fill="#1F3A5F"/><path d="M330 154 V470 M600 154 V470 M870 154 V470" stroke="#C9B68A" stroke-width="8"/>'
    + L.skyline('id', 440, 470, 0.8, '#D5DCE4') + L.floor(470)
    + L.car(220, 545, 1.15, C.navy) + L.car(560, 545, 1.15, C.red) + L.car(900, 545, 1.15, C.gold)
    + L.coins(1110, 595, 7, 1) + L.arrow(1010, 290, 0.9, 'up', C.red),
}; };
