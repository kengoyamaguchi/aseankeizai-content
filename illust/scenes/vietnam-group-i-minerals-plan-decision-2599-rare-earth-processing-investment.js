module.exports = (L, a) => { const { C } = L;
const pit = `<ellipse cx="230" cy="520" rx="180" ry="50" fill="#D9A86E"/><ellipse cx="230" cy="528" rx="134" ry="36" fill="#C79058"/><ellipse cx="230" cy="535" rx="90" ry="23" fill="#B27944"/><ellipse cx="230" cy="540" rx="48" ry="11" fill="#8F5D33"/>`;
const ore = L.g(490, 560, 1, `<path d="M-60 0 L-42 -46 L-8 -62 L34 -48 L60 0 Z" fill="#8A5BB8"/><path d="M-42 -46 L-8 -62 L4 -20 L-24 0 H-60 Z" fill="#A97ED3"/>`);
return {
  sun: [1080, 130, 48],
  body: L.hills(430) + L.ground(440, '#CDBE98') + pit + ore + L.arrow(630, 500, 0.7, 'right', C.gold)
    + L.factory(730, 560, 1.5) + L.flag('vn', 1040, 350, 1, 190),
}; };
