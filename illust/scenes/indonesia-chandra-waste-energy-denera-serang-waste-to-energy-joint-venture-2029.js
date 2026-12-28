module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, pylon, bolt, palm, g} = L;
  const truck = g(130, 540, 1, `<rect x="0" y="-92" width="130" height="70" rx="6" fill="#5E8C5A"/><path d="M130 -70 H172 L192 -44 V-22 H130 Z" fill="${C.navy}"/><rect x="142" y="-62" width="28" height="18" fill="#CFE0EA"/><rect x="0" y="-24" width="192" height="8" fill="#3B465C"/><circle cx="36" cy="-12" r="14" fill="#2A3346"/><circle cx="152" cy="-12" r="14" fill="#2A3346"/>`);
  const pile = g(370, 540, 1, `<path d="M0 0 Q22 -52 62 -44 Q92 -92 136 -56 Q180 -52 196 0 Z" fill="#8A7A5C"/><rect x="50" y="-32" width="26" height="18" fill="#5E8C7A"/><rect x="104" y="-42" width="28" height="20" fill="#B5563F"/><rect x="140" y="-20" width="22" height="14" fill="#D8B27C"/>`);
  return {
    sun: [1080, 120, 46],
    body: hills(470) + ground(490) + truck + pile + gasPlant(630, 540, 1.5) +
      pylon(970, 540, 1.1) + bolt(880, 250, 0.9, true) + palm(1095, 540, 0.9),
  };
};
