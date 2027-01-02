module.exports = (L, a) => {
  const {C, g, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, factory, shop, magnifier, tag, route, charger, crane, train, track, cship, parcel, pump, sprout, bars, merge} = L;
  return { sun:[1070,120,48], body: hills(430)+ground(480,'#B9C79A')+palm(140,480,1.5)+palm(300,480,1.2)+factory(800,480,1.1)+sprout(150,545,1.1)+sprout(260,545,1.1)+pump(450,590,1.4)+car(740,590,1.3,C.navy)+flag('th',1085,330,1,250) };
};
