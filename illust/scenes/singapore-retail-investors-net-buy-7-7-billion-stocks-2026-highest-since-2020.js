module.exports = (L, a) => {
  const {C, g, ground, hills, sea, skyline, blocks, house, person, coins, plane, palm, flag, doc, stamp, bank, arrow, car, factory, shop, magnifier, tag, route, charger, crane, train, track, cship, parcel, pump, sprout, bars, merge} = L;
  return { sun:[1070,120,48], body: ground(480,'#C9CDBE')+skyline('sg',560,480,0.9,'#C3CEDA')+bank(210,480,1.3)+bars(640,580,260,[0.93,0.26,0.77],[C.gray,C.gold,C.red],240)+person(120,590,1.2,C.navy)+person(220,590,1.2,C.teal)+person(320,590,1.2,C.gold)+coins(470,585,8,1.4)+flag('sg',1085,330,1,250) };
};
