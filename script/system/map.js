import Color from "../config/color.js";
import Config from "../config/config.js";

export default class map {
    constructor(
        p,
        wallManager,
        tankManager,
        // objectManager,
        watchSystem
    ) {
        this.p = p;

        this.wallManager = wallManager;
        this.tankManager = tankManager;
        // this.objectManager = objectManager;
        this.watchSystem = watchSystem;

        this.layout = {
            padding: 10,
            size: 150,
            textSize: 14,
            strokeWeight: 3,
            marker: 4,
            height: 20,
        };

        this.scale = Math.min(
            this.layout.size / Config.map.width,
            this.layout.size / Config.map.height
        );
    }

    draw() {
        const p = this.p;

        const width = Config.map.width * this.scale;
        const height = Config.map.height * this.scale;

        const x = p.width - width - this.layout.padding;
        const y = p.height - height - this.layout.padding;

        p.push();

        p.resetMatrix();

        // // マップ内の情報表示
        // p.textAlign(p.RIGHT, p.CENTER);
        // p.textSize(this.layout.textSize);
        // p.stroke(Color.name.stroke);
        // p.strokeWeight(this.layout.strokeWeight);
        // p.fill(Color.name.color);
        //
        // p.text(
        //     `Objects: ${this.objectManager.objects.length}`,
        //     p.width - this.layout.padding,
        //     y - this.layout.height / 2
        // );
        //
        // p.text(
        //     `Tanks: ${this.tankManager.tanks.length}`,
        //     p.width - this.layout.padding,
        //     y - this.layout.height - this.layout.height / 2
        // );

        // マップ背景
        p.rectMode(p.CORNER);
        p.stroke(Color.map.border);
        p.strokeWeight(this.layout.strokeWeight);
        p.fill(Color.map.fill);
        p.rect(x, y, width, height);

        // マップ座標に変換
        p.translate(x, y);
        p.scale(this.scale);

        // 壁
        p.noStroke();
        p.fill(Color.map.wall);

        for (const wall of this.wallManager.walls) {
            p.rect(
                wall.x,
                wall.y,
                wall.width,
                wall.height
            );
        }

        // for (const object of this.objectManager.objects) {
        //     if (!object.get().active) continue;
        //
        //     p.fill(object.shape.color.border);
        //
        //     p.circle(
        //         object.get().x,
        //         object.get().y,
        //         3 / this.scale
        //     );
        // }
        //
        // for (const tank of this.tankManager.tanks) {
        //     if (!tank.get().active || tank.get().type !== "cpu") continue;
        //
        //     p.fill(Color.map.cpu);
        //
        //     p.circle(
        //         tank.get().x,
        //         tank.get().y,
        //         this.layout.marker / this.scale
        //     );
        // }

        if (this.tankManager.player) {
            const player = this.tankManager.player.get();

            if (player.active) {
                p.fill(Color.map.player);

                p.circle(
                    player.x,
                    player.y,
                    this.layout.marker / this.scale
                );
            }
        }

        if (this.watchSystem.watch) {
            const watch = this.watchSystem.watch.get();

            if (watch.active) {
                p.fill(Color.map.watch);

                p.circle(
                    watch.x,
                    watch.y,
                    this.layout.marker / this.scale
                );
            }
        }

        p.pop();
    }
}
