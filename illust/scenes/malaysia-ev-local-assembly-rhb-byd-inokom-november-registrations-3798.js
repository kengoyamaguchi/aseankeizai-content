module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('my', 960, 440, 0.8, '#CBD5E1') + L.floor(440) + L.factory(110, 440, 1.7)
    + '<rect x="40" y="560" width="950" height="20" fill="#6F7F92"/><g fill="#4E5B6C"><circle cx="150" cy="590" r="12"/><circle cx="350" cy="590" r="12"/><circle cx="550" cy="590" r="12"/><circle cx="750" cy="590" r="12"/><circle cx="930" cy="590" r="12"/></g>'
    + L.car(180, 558, 1.1, C.teal, true) + L.car(560, 558, 1.1, C.navy, true) + L.person(1080, 595, 1.1, C.red, C.gold),
}; };
