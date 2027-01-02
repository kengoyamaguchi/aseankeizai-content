module.exports = (L, a) => {
  const {C, g, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, factory, shop, magnifier, tag, route, charger, crane, train, track, cship, parcel, pump, sprout, bars, merge} = L;
  return { sun:[1070,120,48], body: ground(480,'#C9CDBE')+blocks(90,480,[[0,90,190],[120,90,150]],C.navy)+merge([320,300],[320,440],[500,370],C.red)+blocks(540,480,[[0,130,240]],C.blue)+doc(820,520,1.25,-4,5,[1])+stamp(955,500,1.1)+person(440,590,1.3,C.navy)+person(560,590,1.3,C.red)+flag('ph',1085,330,1,250) };
};
