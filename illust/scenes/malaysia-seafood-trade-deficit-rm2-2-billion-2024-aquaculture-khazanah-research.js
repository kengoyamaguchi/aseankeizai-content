module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 130, 50],
  body: L.sea(380, [[160, 580, 70], [620, 590, 90], [1000, 600, 70]])
    + '<g fill="none" stroke="#8A6A45" stroke-width="9"><rect x="110" y="430" width="170" height="90" rx="8"/><rect x="290" y="430" width="170" height="90" rx="8"/></g><g fill="#E6EEF2" opacity="0.5"><rect x="118" y="438" width="154" height="74"/><rect x="298" y="438" width="154" height="74"/></g>'
    + [[165,460],[225,488],[345,462],[405,490]].map(([x,y])=>L.g(x, y, 0.5, '<path d="M-40 0 Q0 -34 40 0 Q0 34 -40 0 Z M36 0 L66 -20 V20 Z" fill="#D9823B"/><circle cx="-22" cy="-4" r="4" fill="#FFFFFF"/>')).join('')
    + L.cship(840, 480, 0.95, -1)
    + L.g(570, 260, 1.5, '<path d="M-60 0 Q0 -50 60 0 Q0 50 -60 0 Z M54 0 L98 -30 V30 Z" fill="#1F3A5F"/><circle cx="-32" cy="-6" r="6" fill="#FFFFFF"/>')
    + L.arrow(780, 260, 0.8, 'left', C.red),
}; };
