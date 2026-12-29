module.exports = (L, a) => {
  const {C, skyline, hills, ground, barrier, parcel, g, coins, warn} = L;
  const truck = g(560, 540, 1, `<rect x="-250" y="-190" width="330" height="150" rx="6" fill="${C.navy}"/><path d="M90 -150 H160 L200 -95 V-40 H90 Z" fill="${C.red}"/><path d="M108 -136 H152 L180 -95 H108 Z" fill="#DCE6F0"/><rect x="-255" y="-44" width="460" height="16" fill="#3A4A63"/>` +
    [-200, -140, -20, 150].map(x => `<circle cx="${x}" cy="-22" r="26" fill="#26344A"/><circle cx="${x}" cy="-22" r="11" fill="#C9D1DC"/>`).join('') +
    `<g fill="#C89B66"><rect x="-235" y="-250" width="80" height="60"/><rect x="-145" y="-262" width="90" height="72"/><rect x="-45" y="-244" width="100" height="54"/><rect x="-190" y="-306" width="84" height="56"/><rect x="-92" y="-312" width="80" height="50"/></g><g stroke="#A67C4C" stroke-width="4"><path d="M-195 -250 V-190 M-100 -262 V-190 M5 -244 V-190 M-148 -306 V-250 M-52 -312 V-262"/></g>`);
  return { sun: [1080, 120, 46], body: skyline('id', 170, 470, 0.9, '#C9D3CB') + ground(470, C.green) + ground(520, '#B9B2A5') + truck + barrier(800, 500, 210) + warn(1100, 530, 0.9) };
};
