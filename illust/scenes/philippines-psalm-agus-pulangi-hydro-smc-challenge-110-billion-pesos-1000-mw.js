module.exports = (L, a) => { const { C } = L; return {
  sun: [1080, 120, 50],
  body: L.clouds([[640, 130, 0.9]]) + L.hills(330, '#8FA88A') + '<rect y="330" width="1200" height="300" fill="#8DAE74"/>'
    + '<path d="M0 330 H600 V400 H0 Z" fill="#5F93B8"/>'
    + '<path d="M170 320 H640 L690 520 H120 Z" fill="#D5DAE0"/><path d="M160 312 H650 V334 H160 Z" fill="#8D97A8"/>'
    + '<path d="M250 370 H310 L322 520 H238 Z M375 370 H435 L447 520 H363 Z M500 370 H560 L572 520 H488 Z" fill="#CFE6F2"/>'
    + '<path d="M0 520 H760 Q900 560 860 630 H0 Z" fill="#5F93B8"/>' + L.waves([[120, 560, 110], [400, 590, 130], [620, 560, 80]])
    + L.pylon(840, 480, 0.95) + L.pylon(1060, 480, 0.95) + L.wire([840, 300], [1060, 300], 24)
    + L.bolt(960, 400, 1.3, true) + L.person(1000, 590, 1, C.navy, C.gold),
}; };
