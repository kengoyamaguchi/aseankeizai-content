module.exports = (L, a) => { const { C } = L; return {
  body: L.skyline('my', 1070, 540, 0.95, '#C5D0C0') + L.floor(540)
    + L.phone(230, 395, 1.2, `<rect x="-42" y="-84" width="84" height="60" rx="6" fill="#E1E8F0"/><rect x="-24" y="-68" width="48" height="30" rx="4" fill="${C.gold}"/><rect x="-42" y="-10" width="38" height="38" rx="5" fill="${C.teal}"/><rect x="4" y="-10" width="38" height="38" rx="5" fill="${C.blue}"/><rect x="-42" y="66" width="84" height="18" rx="9" fill="${C.red}"/>`)
    + L.route([[320, 270], [430, 170], [540, 270]], C.navy) + L.doc(620, 480, 1.25, -4, 6, [2]) + L.stamp(710, 400, 0.9)
    + L.parcel(860, 540, 1.1) + L.person(420, 540, 1, C.teal),
}; };
