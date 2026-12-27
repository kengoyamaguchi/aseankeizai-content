module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 50],
  body: L.clouds([[560, 150, 0.8], [860, 130, 0.7]]) + L.hills(400) + L.skyline('id', 940, 430, 0.8, '#CBD5E1') + L.ground(430, '#BFD0AE')
    + L.plane(720, 250, 0.7)
    + '<path d="M0 500 H1200" stroke="#6F7F92" stroke-width="8"/><path d="M0 512 H1200" stroke="#A98B62" stroke-width="10" stroke-dasharray="26 18"/><path d="M130 392 H860 Q960 392 1000 470 Q1004 494 980 494 H130 Z" fill="#F3F6FA" stroke="#1F3A5F" stroke-width="5"/><path d="M132 456 H992 L998 474 H132 Z" fill="#C9752B"/><g fill="#1F3A5F"><rect x="160" y="410" width="80" height="34" rx="5"/><rect x="260" y="410" width="80" height="34" rx="5"/><rect x="360" y="410" width="80" height="34" rx="5"/><rect x="460" y="410" width="80" height="34" rx="5"/><rect x="560" y="410" width="80" height="34" rx="5"/><rect x="660" y="410" width="80" height="34" rx="5"/><path d="M860 410 Q920 412 950 444 H860 Z"/></g>'
    + '<path d="M0 560 H1200 V630 H0 Z" fill="#D9DEE5"/>' + L.person(260, 606, 0.85, C.red, C.gold) + L.person(350, 606, 0.85, C.teal) + L.person(720, 606, 0.85, C.navy) + '<rect x="385" y="566" width="32" height="40" rx="5" fill="#8A5A34"/><rect x="755" y="566" width="32" height="40" rx="5" fill="#C0392B"/>',
}; };
