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
        width: 8000,
        height: 8000,
    },

    area: {
        width: 800,
        height: 800,
    },

    spawn: {
        width: 2800,
        height: 2800,
    },

    wall: {
        density: 25 / 100,
        margin: 2,
    },

    tank: {
        max: 20,
        spawn: 1 / 100,
    },

    object: {
        max: 400,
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