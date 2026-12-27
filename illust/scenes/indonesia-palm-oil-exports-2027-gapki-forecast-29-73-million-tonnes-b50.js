module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 50],
  body: L.clouds([[640, 130, 0.9]]) + L.sea(400, [[640, 440, 90], [1000, 455, 110]])
    + '<path d="M0 390 H520 Q600 440 560 520 H1200 V630 H0 Z" fill="#8DAE74"/>'
    + L.palm(90, 500, 1.35) + L.palm(230, 540, 1.5) + L.palm(390, 500, 1.35)
    + L.cship(890, 420, 0.8, 1) + L.pump(690, 600, 0.75) + L.arrow(1080, 560, 0.75, 'down', C.red),
}; };
