module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('ph', 880, 470, 0.9, '#CBD5E1') + L.floor(470) + L.bank(290, 470, 1.4)
    + L.phone(650, 440, 1.05, '<rect x="-34" y="-60" width="68" height="44" rx="6" fill="#3E8C8A"/><path d="M-34 10 H34 M-34 34 H20" stroke="#A6B1C4" stroke-width="8"/>')
    + L.coins(560, 595, 3, 1) + L.coins(770, 595, 7, 1) + L.bank(980, 560, 0.55) + L.coins(1110, 595, 2, 1),
}; };
