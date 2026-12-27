module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.clouds([[560, 190, 0.8], [980, 220, 0.7]]) + L.skyline('th', 960, 450, 0.9, '#CBD5E1') + L.ground(450, '#C9CDD3')
    + '<path d="M80 450 V310 L290 260 L500 310 V450 Z" fill="#F3E7D0"/><path d="M80 310 L290 260 L500 310 V324 H80 Z" fill="#1F3A5F"/><rect x="120" y="360" width="90" height="90" fill="#8D97A8"/><rect x="245" y="360" width="90" height="90" fill="#8D97A8"/><rect x="370" y="360" width="90" height="90" fill="#8D97A8"/>'
    + L.plane(760, 200, 1.25)
    + L.parcel(170, 550, 1) + L.parcel(270, 550, 1) + L.person(380, 580, 1, C.teal, C.gold)
    + L.coins(640, 570, 3, 1.1) + L.coins(760, 570, 6, 1.1),
}; };
