module.exports = (L, a) => {
  const {C, skyline, floor, bank, warn, g, person} = L;
  const pc = g(560, 540, 1, `<rect x="-150" y="-250" width="300" height="190" rx="12" fill="${C.navy}"/><rect x="-136" y="-236" width="272" height="162" rx="4" fill="#EAF0F6"/><rect x="-14" y="-60" width="28" height="44" fill="#5B6B85"/><rect x="-70" y="-18" width="140" height="18" rx="6" fill="#5B6B85"/><path d="M-26 -160 v-18 a26 26 0 0 1 52 0 v18" fill="none" stroke="${C.navy}" stroke-width="10"/><rect x="-42" y="-162" width="84" height="64" rx="8" fill="${C.red}"/><circle cx="0" cy="-132" r="9" fill="#FFFFFF"/>`);
  return {
    sun: [1090, 120, 44],
    body: skyline('id', 1040, 540, 0.95, '#D8CDB8') + floor(540) + bank(220, 540, 1.1) + pc +
      warn(800, 540, 1.1) + person(920, 540, 1.1, C.teal),
  };
};
