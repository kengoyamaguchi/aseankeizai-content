module.exports = (L, a) => { const { C } = L;
const seat=(r,n,c)=>Array.from({length:n},(_,i)=>{const t=Math.PI*(i+0.5)/n;return `<circle cx="${620-r*Math.cos(t)}" cy="${470-r*Math.sin(t)}" r="13" fill="${i<n*0.57?C.navy:c}"/>`}).join('');
return { body: L.skyline('my', 1000, 530, 0.75, '#CBD5E1') + L.floor(530) + L.bank(220, 530, 1.1) + seat(110,9,'#B9C1CC') + seat(155,13,'#B9C1CC') + seat(200,17,'#B9C1CC') + L.person(620, 545, 1.2, C.red) + L.flag('my', 1085, 320, 1, 210) }; };
