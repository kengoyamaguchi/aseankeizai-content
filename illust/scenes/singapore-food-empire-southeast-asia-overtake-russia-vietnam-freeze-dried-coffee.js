module.exports = (L, a) => { const { C } = L; return {
  sun: [1100, 130, 46],
  body: L.hills(470) + L.ground(470, '#B9C79A') + L.factory(90, 550, 1.6) + L.palm(400, 550, 0.9)
    + L.g(600, 540, 1, '<ellipse cx="0" cy="0" rx="120" ry="16" fill="#D9D2C5"/><path d="M-80 -120 H80 L64 -20 Q60 -4 40 -4 H-40 Q-60 -4 -64 -20 Z" fill="#1F3A5F"/><path d="M78 -100 Q124 -100 114 -66 Q106 -36 68 -42" fill="none" stroke="#1F3A5F" stroke-width="13"/><ellipse cx="0" cy="-120" rx="80" ry="14" fill="#6B4226"/><path d="M-26 -150 q-16 -22 0 -42 q16 -20 0 -40 M22 -150 q-16 -22 0 -42 q16 -20 0 -40" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.85"/>')
    + L.parcel(800, 522, 1) + L.parcel(890, 522, 1, C.teal) + L.skyline('sg', 1040, 470, 0.55, '#A3ADC4'),
}; };
