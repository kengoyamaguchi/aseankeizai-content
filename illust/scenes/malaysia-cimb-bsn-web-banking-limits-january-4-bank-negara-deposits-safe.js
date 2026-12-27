module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('my', 900, 470, 0.9, '#CBD5E1') + L.floor(470) + L.bank(230, 470, 1.15)
    + '<path d="M450 545 H790 L820 575 H420 Z" fill="#8D97A8"/><rect x="470" y="340" width="300" height="205" rx="10" fill="#14253D"/><rect x="486" y="356" width="268" height="173" fill="#F3F6FA"/><circle cx="620" cy="442" r="62" fill="#FFFFFF" stroke="#1F3A5F" stroke-width="10"/><path d="M620 442 V402 M620 442 L648 458" stroke="#C0392B" stroke-width="9" stroke-linecap="round"/>'
    + L.phone(890, 475, 0.95) + L.person(1080, 590, 1.15, C.teal),
}; };
