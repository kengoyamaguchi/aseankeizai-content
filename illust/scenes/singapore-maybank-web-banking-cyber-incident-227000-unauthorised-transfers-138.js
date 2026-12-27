module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('sg', 860, 470, 0.9, '#CBD5E1') + L.floor(470) + L.bank(250, 470, 1.25)
    + '<path d="M470 545 H820 L850 575 H440 Z" fill="#8D97A8"/><rect x="490" y="330" width="310" height="215" rx="10" fill="#14253D"/><rect x="506" y="346" width="278" height="183" fill="#F3F6FA"/>'
    + L.warn(645, 445, 0.9) + L.safe(970, 585, 0.8) + L.person(1100, 590, 1.1, C.navy),
}; };
