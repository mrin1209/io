const Config = {
    canvas: {
        width: window.innerWidth,
        height: window.innerHeight,
    },

    view: {
        width: 1400,
        height: 780,
        chunk: 200,
        grid: 20,
    },

    map: {
        width: 5000,
        height: 5000,
    },

    area: {
        width: 1000,
        height: 1000,
    },

    spawn: {
        width: 3000,
        height: 3000,
    },

    wall: {
        density: 25 / 100,
        margin: 1,
    },

    tank: {
        max: 20,
        spawn: 1 / 100,
    },

    object: {
        max: 200,
        spawn: 10 / 100,
    },

    // seed: 120143,
    seed: Math.floor(Math.random() * 900000) + 100000,
    random: null,

    debug: false,
};

console.log(Config.seed);

if (Config.debug) {
    Config.map.width = 1000;
    Config.map.height = 1000;
    Config.tank.max = 0;
    Config.object.max = 0;
    Config.area.width = 0;
    Config.area.height = 0;
    Config.spawn.width = 0;
    Config.spawn.height = 0;
    Config.wall.density = 0;
}

export default Config;