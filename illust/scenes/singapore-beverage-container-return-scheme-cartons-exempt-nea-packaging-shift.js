module.exports = (L, a) => { const { C } = L;
const bottle = L.g(480, 550, 1.1, `<rect x="-13" y="-190" width="26" height="18" rx="3" fill="${C.red}"/><path d="M-11 -172 H11 V-150 C34 -138 36 -124 36 -108 V-8 Q36 0 28 0 H-28 Q-36 0 -36 -8 V-108 C-36 -124 -34 -138 -11 -150 Z" fill="#9CC7D8"/><rect x="-36" y="-92" width="72" height="42" fill="${C.teal}"/>`);
const can = L.g(600, 550, 1.1, `<rect x="-32" y="-112" width="64" height="112" rx="9" fill="${C.navy}"/><ellipse cx="0" cy="-110" rx="28" ry="7" fill="#C3C9D6"/><rect x="-32" y="-72" width="64" height="26" fill="${C.gold}"/>`);
const carton = L.g(860, 550, 1.1, `<path d="M-40 -130 L-26 -172 H26 L40 -130 Z" fill="#E8DFCB"/><rect x="-26" y="-186" width="52" height="16" fill="#D3C6A8"/><rect x="-40" y="-130" width="80" height="130" fill="#F7F4EE"/><rect x="-40" y="-92" width="80" height="46" fill="${C.dgreen}"/>`);
const rvm = L.g(250, 550, 1, `<rect x="-75" y="-250" width="150" height="250" rx="12" fill="${C.navy}"/><rect x="-52" y="-225" width="104" height="58" rx="6" fill="#9CC7D8"/><circle cx="0" cy="-112" r="34" fill="#1B2333"/><rect x="-40" y="-52" width="80" height="16" rx="8" fill="${C.gold}"/>`);
return {
  body: L.skyline('sg', 1010, 550, 0.8, '#CBD5E1') + L.floor(550) + rvm + bottle + can + L.coins(700, 540, 3, 0.9) + `<path d="M765 250 V550" stroke="${C.gray}" stroke-width="5" stroke-dasharray="12 10"/>` + carton + L.flag('sg', 990, 350, 0.9, 222),
}; };
