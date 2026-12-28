module.exports = (L, a) => { const { C } = L; return {
  sun: [1090, 110, 46],
  body: L.skyline('th', 930, 460, 0.8, '#CBD5E1') + L.floor(460)
    + '<rect x="120" y="180" width="560" height="280" fill="#F3E7D0"/><path d="M100 180 H700 L680 230 H120 Z" fill="#1F3A5F"/><rect x="150" y="255" width="330" height="180" fill="#DCE6EF"/><path d="M160 340 H470 M160 425 H470" stroke="#8A5A36" stroke-width="8"/><rect x="520" y="255" width="120" height="205" fill="#8D97A8"/><path d="M520 280 H640 M520 305 H640 M520 330 H640 M520 355 H640 M520 380 H640 M520 405 H640 M520 430 H640" stroke="#6F7F92" stroke-width="4"/>'
    + '<g id="shoe"><path d="M200 418 V376 Q216 384 232 372 L262 396 Q290 398 292 418 Z" fill="#C0392B"/><path d="M198 414 H294 V422 H198 Z" fill="#FFFFFF"/></g><path d="M350 334 V292 Q366 300 382 288 L412 312 Q440 314 442 334 Z" fill="#2E7D7A"/><path d="M348 328 H444 V336 H348 Z" fill="#FFFFFF"/>'
    + L.parcel(740, 580, 1.1) + L.person(870, 595, 1.1, C.teal),
}; };
