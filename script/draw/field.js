import Color from "../config/color.js";
import Config from "../config/config.js";

export default class Field {
    constructor(p) {
        this.p = p;
    }

    draw(view) {
        const p = this.p;

        const left = Math.max(0, view.left);
        const right = Math.min(Config.map.width, view.right);
        const top = Math.max(0, view.top);
        const bottom = Math.min(Config.map.height, view.bottom);

        p.background(Color.world.back);
        p.push();

        // const spawnWidth = Config.spawn.width;
        // const spawnHeight = Config.spawn.height;
        //
        // p.fill(Color.world.spawn);
        // p.rect(
        //     (Config.map.width - spawnWidth) / 2,
        //     (Config.map.height - spawnHeight) / 2,
        //     spawnWidth,
        //     spawnHeight
        // );
        //
        // const areaWidth = Config.area.width;
        // const areaHeight = Config.area.height;
        //
        // p.fill(Color.world.center);
        // p.rect(
        //     (Config.map.width - areaWidth) / 2,
        //     (Config.map.height - areaHeight) / 2,
        //     areaWidth,
        //     areaHeight
        // );

        p.noStroke();
        p.strokeWeight(1);
        
        p.stroke(Color.world.grid);
        for (let x = Math.floor(left / Config.view.grid) * Config.view.grid; x <= right; x += Config.view.grid) {
            p.line(x, top, x, bottom);
        }
        for (let y = Math.floor(top / Config.view.grid) * Config.view.grid; y <= bottom; y += Config.view.grid) {
            p.line(left, y, right, y);
        }

        p.stroke(Color.world.chunk);
        for (let x = Math.floor(left / Config.view.chunk) * Config.view.chunk; x <= right; x += Config.view.chunk) {
            p.line(x, top, x, bottom);
        }
        for (let y = Math.floor(top / Config.view.chunk) * Config.view.chunk; y <= bottom; y += Config.view.chunk) {
            p.line(left, y, right, y);
        }

        p.pop();
    }
}