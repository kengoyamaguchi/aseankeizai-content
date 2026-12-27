module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.clouds([[620, 130, 0.8]]) + L.skyline('id', 960, 450, 0.8, '#CBD5E1') + L.ground(450, '#C9CDD3')
    + '<rect x="110" y="270" width="380" height="180" fill="#F3E7D0"/><path d="M90 272 L130 215 H470 L510 272 Z" fill="#A8553A"/><rect x="140" y="320" width="150" height="80" fill="#9CC0D6"/><rect x="350" y="320" width="95" height="130" fill="#6F7F92"/><path d="M350 335 H445 M350 355 H445 M350 375 H445 M350 395 H445 M350 415 H445 M350 435 H445" stroke="#4E5B6C" stroke-width="4"/>'
    + L.barrier(330, 545, 200)
    + '<path d="M600 520 H960 V542 H600 Z" fill="#8D97A8"/><path d="M625 542 H645 V605 H625 Z M915 542 H935 V605 H915 Z" fill="#6F7F92"/><path d="M625 480 H725 V520 H625 Z M745 480 H845 V520 H745 Z" fill="#D9DEE5" stroke="#6F7F92" stroke-width="4"/><circle cx="655" cy="498" r="13" fill="#F6F0E0"/><rect x="680" y="488" width="32" height="20" fill="#5E8C4A"/><circle cx="775" cy="498" r="13" fill="#F6F0E0"/><rect x="800" y="488" width="32" height="20" fill="#C9752B"/>'
    + L.doc(790, 400, 0.95, 4, 4, [1]) + L.magnifier(880, 380, 0.75) + L.person(1070, 600, 1.15, '#F3F6FA', C.teal),
}; };
