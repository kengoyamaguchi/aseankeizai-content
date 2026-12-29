module.exports = (L, a) => {
  const {C, hills, ground, pie, doc, stamp, coins, g, flag} = L;
  const mine = g(0, 0, 1, `<ellipse cx="270" cy="500" rx="210" ry="48" fill="#D9A86E"/><ellipse cx="270" cy="506" rx="158" ry="35" fill="#C79058"/><ellipse cx="270" cy="511" rx="108" ry="23" fill="#B27944"/><ellipse cx="270" cy="515" rx="60" ry="12" fill="#8F5D33"/>`);
  const digger = g(470, 470, 1, `<rect x="-50" y="-22" width="100" height="22" rx="11" fill="#26344A"/><rect x="-36" y="-66" width="72" height="44" rx="4" fill="${C.gold}"/><rect x="0" y="-60" width="28" height="24" fill="#DCE6F0"/><path d="M-34 -54 L-86 -112 L-128 -58" fill="none" stroke="${C.gold}" stroke-width="13" stroke-linejoin="round"/><path d="M-146 -62 H-112 L-118 -32 H-140 Z" fill="${C.navy}"/>`);
  return { sun: [1090, 120, 44], body: hills(440, '#B8C6D3') + ground(440, '#C9B68A') + mine + digger + pie(720, 270, 110, 0.6, C.red) + doc(960, 420, 1.1, 4, 6, [2]) + stamp(1040, 470, 0.8) + coins(700, 550, 7, 1) + coins(780, 550, 4, 1) };
};
