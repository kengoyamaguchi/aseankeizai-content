module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('th', 930, 460, 0.8, '#CBD5E1') + L.ground(460, '#D8C7A2')
    + L.shop(130, 560, 1.4, C.teal) + L.shop(310, 560, 1.4, C.gold)
    + L.arrow(530, 330, 1, 'up', C.green) + L.arrow(690, 330, 1, 'down', C.red)
    + L.parcel(760, 560, 1.2) + L.person(890, 590, 1.15, C.navy),
}; };
