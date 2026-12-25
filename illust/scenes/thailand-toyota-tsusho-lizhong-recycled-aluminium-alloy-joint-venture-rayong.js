module.exports = (L, a) => { const { C } = L;
const bar = (x, y) => `<path d="M${x} ${y} l14 -30 h72 l14 30 Z" fill="#C9D1DB" stroke="${C.navy}" stroke-width="3"/>`;
const ingots = bar(560, 540) + bar(665, 540) + bar(770, 540) + bar(612, 509) + bar(717, 509) + bar(665, 478);
const wheel = `<circle cx="960" cy="482" r="58" fill="${C.navy}"/><circle cx="960" cy="482" r="40" fill="#DDE3EA"/><g stroke="${C.navy}" stroke-width="7"><path d="M960 442 V522"/><path d="M920 482 H1000"/><path d="M932 454 L988 510"/><path d="M988 454 L932 510"/></g><circle cx="960" cy="482" r="10" fill="${C.gold}"/>`;
return { sun: [900, 130, 52], body: L.hills(440, '#B9C6D3') + L.ground(500) + L.factory(130, 540, 1.6) + ingots + wheel + L.flag('th', 1085, 320, 0.9, 200) }; };
