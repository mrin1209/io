import Config from "../config/config.js";
import Random from "../core/random.js";
import Collision from "../core/collision.js";

export default class Spawn {
    constructor() {
        this.tankManager = null;
        this.objectManager = null;
        this.wallManager = null;
        this.collision = new Collision();
        this.random = new Random();
    }

    tank() {
        const maxAttempts = 200;

        const wallRadius = 15;
        const tankRadius = 400;
        const objectRadius = 50;

        const margin = Config.wall.margin * Config.view.chunk;
        const spawnMargin = margin + wallRadius;

        const centerX = Config.map.width / 2;
        const centerY = Config.map.height / 2;

        const areaW = Config.spawn.width;
        const areaH = Config.spawn.height;

        const centerW = Config.area.width;
        const centerH = Config.area.height;

        for (let i = 0; i < maxAttempts; i++) {
            const x = this.random.get(spawnMargin, Config.map.width - spawnMargin);
            const y = this.random.get(spawnMargin, Config.map.height - spawnMargin);

            // const area =
            //     Math.abs(x - centerX) < areaW / 2 &&
            //     Math.abs(y - centerY) < areaH / 2;
            //
            // if (area) continue;

            const center =
                Math.abs(x - centerX) < centerW / 2 &&
                Math.abs(y - centerY) < centerH / 2;

            if (center) continue;

            if (this.collision.outside({x, y, radius: wallRadius})) continue;
            if (this.wallManager.check({x, y, radius: wallRadius})) continue;

            const overlapsTank = this.tankManager.tanks.some(tank =>
                this.collision.circleCircle({x, y, radius: tankRadius}, tank.get())
            );

            const overlapsObject = this.objectManager.objects.some(object =>
                this.collision.circleCircle({x, y, radius: objectRadius}, object.get())
            );

            if (overlapsObject) continue;

            if (overlapsTank) continue;

            return { x, y };
        }

        return null;
    }

    object() {
        const maxAttempts = 1;

        const wallRadius = 50;
        const objectRadius = 50;

        const centerX = Config.map.width / 2;
        const centerY = Config.map.height / 2;

        const areaW = Config.area.width;
        const areaH = Config.area.height;

        const spawnW = Config.spawn.width;
        const spawnH = Config.spawn.height;

        for (let i = 0; i < maxAttempts; i++) {
            const x = this.random.get() * (Config.map.width - wallRadius * 2) + wallRadius;
            const y = this.random.get() * (Config.map.height - wallRadius * 2) + wallRadius;

            if (this.collision.outside({x, y, radius: wallRadius})) continue;
            if (this.wallManager.check({x, y, radius: wallRadius})) continue;

            const overlapsObject = this.objectManager.objects.some(object =>
                this.collision.circleCircle({x, y, radius: objectRadius}, object.get())
            );

            if (overlapsObject) continue;

            const dx = Math.abs(x - centerX);
            const dy = Math.abs(y - centerY);

            let level;

            if (dx <= areaW / 2 && dy <= areaH / 2) {
                level = 3;
            } else if (dx <= spawnW / 2 && dy <= spawnH / 2) {
                level = 2;
            } else {
                level = 1;
            }

            return {
                x: x,
                y: y,
                level,
            };
        }

        return null;
    }
}