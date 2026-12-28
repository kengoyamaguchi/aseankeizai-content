module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('my', 930, 460, 0.85, '#CBD5E1') + L.ground(460, '#D8C7A2')
    + '<rect x="120" y="260" width="430" height="200" fill="#E7ECF2"/><rect x="120" y="244" width="430" height="20" fill="#1F3A5F"/><g fill="#8FA3BA"><rect x="150" y="290" width="16" height="140"/><rect x="186" y="290" width="16" height="140"/><rect x="222" y="290" width="16" height="140"/><rect x="258" y="290" width="16" height="140"/></g><rect x="150" y="216" width="60" height="28" fill="#6F7F92"/><rect x="240" y="216" width="60" height="28" fill="#6F7F92"/><rect x="330" y="216" width="60" height="28" fill="#6F7F92"/>'
    + L.rack(400, 455, 0.9) + L.crane(690, 460, 2.2, C.gold) + L.person(850, 595, 1.1, C.red, C.gold) + L.person(960, 595, 1.1, C.navy, C.gold),
}; };
