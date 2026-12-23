import Config from "../config/config.js";
import Tanks from "../config/tanks.js";
import Color from "../config/color.js";

export default class Upgrade {
    constructor(p) {
        this.p = p;

        this.tanks = [];

        this.layout = {
            padding: 10,
            width: 80,
            height: 80,
            gap: 10,
            textSize: 14,
            strokeWeight: 3,
            size: 15,
        };
    }

    set(tank) {
        const tanks = Object.entries(Tanks[tank.get().tier + 1]?.[tank.get().tank] ?? []);

        this.tanks = tanks.map(([key, value], index) => {
            const preview = new value({
                p: this.p,
                previewScale: this.layout.size / tank.get().radius,
                level: tank.get().level,
                type: 'player',
                name: key,
            });

            return preview;
        });
    }

    pressed(x, y) {
        if (!this.tanks) return;

        const p = this.p;

        const total = this.tanks.length * (this.layout.width + this.layout.gap) - this.layout.gap;

        const index = this.tanks.findIndex((tank, index) => {
            const itemX = (p.width - total) / 2 + index * (this.layout.width + this.layout.gap);
            const itemY = p.height - this.layout.height - this.layout.padding;

            return (
                x >= itemX &&
                x <= itemX + this.layout.width &&
                y >= itemY &&
                y <= itemY + this.layout.height
            );
        });

        return index === -1 ? null : this.tanks[index].constructor;
    }

    draw(tank) {
        if (!this.tanks) return;
        if (!tank) return;
        const tankData = tank.get();
        if (tankData.class !== 'tank') return;
        if (tankData.type === 'cpu') return;
        if (!Config.debug && !tank.get().upgradeToken) return;

        const p = this.p;

        const total = this.tanks.length * (this.layout.width + this.layout.gap) - this.layout.gap;

        p.push();
        p.resetMatrix();

        const colors = [
            Color.blue,
            Color.red,
            Color.yellow,
            Color.green,
        ];

        this.tanks.forEach((tank, index) => {
            const x = (p.width - total) / 2 + index * (this.layout.width + this.layout.gap);
            const y = p.height - this.layout.height - this.layout.padding;

            const color = colors[index % 4];

            p.stroke(Color.upgrade.stroke);
            p.strokeWeight(this.layout.strokeWeight);
            p.fill(color.fill);
            p.rect(
                x,
                y,
                this.layout.width,
                this.layout.height,
            );

            p.push();
            p.translate(x + this.layout.width / 2, y + this.layout.height / 2);
            tank.previewScale = this.layout.size / tank.get().radius,
            tank.draw(true);
            tank.drawName(true);

            p.pop();
        });

        p.pop();
    }
}