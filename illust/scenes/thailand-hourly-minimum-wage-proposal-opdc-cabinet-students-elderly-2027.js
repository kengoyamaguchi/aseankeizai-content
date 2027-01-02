module.exports = (L, a) => ({
  sun: [1090, 120, 42], body: L.skyline('th', 980, 450, 0.75, '#D6C9B0') + L.ground(450, '#C9B68A') + L.shop(260, 550, 1.1, L.C.teal) + L.person(480, 552, 1, L.C.gold) + L.person(560, 552, 1, L.C.navy) + L.g(740, 300, 1, '<circle cx="0" cy="0" r="92" fill="#1F2F4F"/><circle cx="0" cy="0" r="78" fill="#FFFFFF"/><path d="M0 0 L0 -78 A78 78 0 0 1 67.5 39 Z" fill="#E9B44C"/><path d="M0 0 L0 -58 M0 0 L42 24" stroke="#1F2F4F" stroke-width="8" stroke-linecap="round"/><circle r="8" fill="#C8453B"/>') + L.coins(760, 552, 5, 1),
});
