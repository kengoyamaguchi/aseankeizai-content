module.exports = (L, a) => {
  const {C, skyline, floor, phone, car, train, plane, route, person} = L;
  return {
    sun: [1090, 110, 42],
    body: skyline('vn', 1080, 540, 0.9, '#D3DBE5') + floor(540) +
      phone(300, 370, 1.35, `<circle cx="0" cy="-44" r="20" fill="${C.navy}"/><path d="M-34 14 Q-34 -18 0 -18 Q34 -18 34 14 Z" fill="${C.navy}"/><rect x="-36" y="32" width="72" height="12" rx="6" fill="${C.red}"/><rect x="-36" y="54" width="48" height="10" rx="5" fill="#C9D1DC"/>`) +
      route([[400, 300], [520, 180], [650, 190]], C.red, true) + route([[400, 400], [500, 380], [590, 450]], C.red, true) +
      plane(780, 190, 0.9) + car(620, 540, 1.25, C.teal, true) + person(150, 540, 1, C.navy) + person(900, 540, 1, C.gold),
  };
};
