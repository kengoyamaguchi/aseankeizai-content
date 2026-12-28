module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('sg', 880, 460, 0.8, '#CBD5E1') + L.ground(460, '#C9CDD3')
    + L.blocks(120, 460, [[0, 130, 250, C.navy], [150, 110, 180, C.blue]])
    + L.doc(520, 330, 1.05, 0, 4, [1]) + L.magnifier(640, 330, 0.9)
    + L.person(480, 595, 1.05, C.teal) + L.person(600, 595, 1.05, C.red) + L.person(720, 595, 1.05, C.gray) + L.person(840, 595, 1.05, C.gray),
}; };
