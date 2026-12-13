module.exports = (L, a) => {
  const {C, g, sea, cship, crane, charger, flag, clouds, route, parcel} = L;
  const bus = (x, y, s) => g(x, y, s, `<rect x="-120" y="-120" width="240" height="96" rx="14" fill="${C.teal}"/><rect x="-104" y="-104" width="52" height="40" rx="5" fill="#EAF1F5"/><rect x="-44" y="-104" width="52" height="40" rx="5" fill="#EAF1F5"/><rect x="16" y="-104" width="52" height="40" rx="5" fill="#EAF1F5"/><rect x="76" y="-104" width="30" height="64" rx="4" fill="#EAF1F5"/><rect x="-120" y="-50" width="240" height="8" fill="${C.navy}"/><circle cx="-72" cy="-24" r="22" fill="#2B2F36"/><circle cx="-72" cy="-24" r="9" fill="#C9CED6"/><circle cx="72" cy="-24" r="22" fill="#2B2F36"/><circle cx="72" cy="-24" r="9" fill="#C9CED6"/>`);
  return {
    sun: [1060, 120, 46],
    body: sea(420, [[820, 470, 70], [980, 530, 80], [900, 600, 90], [1100, 470, 60]]) +
      `<path d="M0 420 L720 420 L790 630 L0 630 Z" fill="#C2A77E"/><path d="M0 560 L760 560 L790 630 L0 630 Z" fill="#B3976C"/>` +
      clouds([[560, 150, 1], [760, 230, 0.7]]) +
      crane(560, 470, 0.9) + bus(300, 560, 1.0) + charger(490, 575, 0.8) +
      flag('vn', 80, 250, 0.9, 244) +
      cship(930, 480, 0.8, 1),
  };
};
