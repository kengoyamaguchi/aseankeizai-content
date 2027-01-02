module.exports = (L, a) => ({
  body: L.skyline('sg', 960, 540, 0.95, '#C5D0DC') + L.floor(540) + L.plane(560, 180, 0.95) + L.barrier(470, 500, 300) + L.warn(330, 400, 0.9) + L.person(200, 542, 1, L.C.navy) + L.g(262, 542, 1, '<rect x="-18" y="-50" width="36" height="46" rx="5" fill="#C8453B"/><path d="M-8 -50 V-66 H8 V-50" fill="none" stroke="#1F2F4F" stroke-width="4"/><circle cx="-10" cy="-3" r="4" fill="#1F2F4F"/><circle cx="10" cy="-3" r="4" fill="#1F2F4F"/>'),
});
