module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.clouds([[600, 130, 0.8]]) + L.skyline('sg', 900, 460, 0.8, '#D5DCE6') + L.ground(460, '#B7C9A8')
    + L.blocks(110, 460, [[0, 130, 190, '#F0E2C6'], [150, 130, 230, '#E8C9A0'], [300, 130, 210, '#F0E2C6'], [450, 130, 250, '#E8C9A0']], '#F0E2C6')
    + '<g fill="none" stroke="#C9A24B" stroke-width="12"><circle cx="760" cy="500" r="30"/><path d="M790 500 H880 M850 500 V524 M872 500 V520"/></g>'
    + L.person(200, 600, 1.05, C.teal) + L.person(290, 600, 1.05, C.red) + L.parcel(420, 570, 1) + L.parcel(510, 570, 1) + L.arrow(1040, 520, 0.8, 'down', C.blue),
}; };
