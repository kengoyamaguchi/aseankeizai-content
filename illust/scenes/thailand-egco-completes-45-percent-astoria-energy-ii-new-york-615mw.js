module.exports = (L, a) => { const { C } = L;
const city = L.blocks(620, 530, [[0, 70, 230], [80, 60, 300], [150, 76, 200], [236, 60, 270]], '#8FA0B8');
return { sun: [560, 130, 42], body: L.floor(530) + city + L.gasPlant(120, 530, 1.7) + L.pylon(450, 530, 1.05) + L.wire([450, 330], [640, 300], 24) + L.coins(990, 530, 7, 1) + L.flag('th', 1090, 320, 1, 210) }; };
