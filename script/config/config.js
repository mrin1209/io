const Config = {
    map: {
        width: 5000,
        height: 5000,
    },

    view: {
        width: 1400,
        height: 780,
        chunk: 200,
        grid: 20,
    },

    area: {
        width: 1000,
        height: 1000,
    },

    spawn: {
        width: 3000,
        height: 3000,
    },

    canvas: {
        width: window.innerWidth,
        height: window.innerHeight,
    },

    tank: {
        max: 20,
        spawn: 0.01,
    },

    object: {
        max: 200,
        spawn: 0.01,
    },

    wall: {
        density: 0.2,
        margin: 2,
    },

    // seed: Math.floor(Math.random() * 900000) + 100000,
    // seed: 685251,
    seed: 697386,
    random: null,

    debug: false,
};

console.log(Config.seed);

if (Config.debug) {
    Config.map.width = 1000;
    Config.map.height = 1000;
    Config.tank.max = 0;
    Config.object.max = 10;
    Config.area.width = 0;
    Config.area.height = 0;
    Config.spawn.width = 0;
    Config.spawn.height = 0;
}

export default Config;