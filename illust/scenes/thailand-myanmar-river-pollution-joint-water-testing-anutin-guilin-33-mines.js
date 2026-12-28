module.exports = (L, a) => {
  const {C, hills, magnifier, person, flag, g} = L;
  const river = `<rect x="0" y="430" width="1200" height="200" fill="#8DAE74"/><path d="M560 430 C540 480 700 510 600 560 C560 590 520 610 500 630 L820 630 C800 600 850 560 800 520 C760 490 640 470 640 430 Z" fill="#7FA6B8"/><path d="M590 450 C600 490 740 515 680 560 C650 590 630 610 620 630" fill="none" stroke="#B98A4E" stroke-width="16" opacity="0.7"/>`;
  const mine = g(210, 430, 1, `<path d="M-140 40 L-96 -20 L-40 -20 L-24 -62 L52 -62 L72 -20 L126 -20 L170 40 Z" fill="#C79058"/><path d="M-96 -20 H126 M-120 10 H148" stroke="#8F5D33" stroke-width="5"/>`);
  const flask = g(960, 330, 1.3, `<path d="M-16 -70 H16 V-26 L46 34 Q50 48 34 48 H-34 Q-50 48 -46 34 L-16 -26 Z" fill="#F7F4EE" stroke="${C.navy}" stroke-width="5"/><path d="M-32 8 H32 L44 34 Q46 44 34 44 H-34 Q-46 44 -44 34 Z" fill="#B98A4E"/>`);
  return {
    sun: [1090, 110, 42],
    body: hills(430) + river + mine + person(420, 560, 1, C.navy) + person(490, 560, 1, C.teal) +
      flask + magnifier(760, 290, 0.95),
  };
};
