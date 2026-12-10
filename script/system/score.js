import Color from "../config/color.js";

export default class Score {
    constructor(p) {
        this.p = p;

        this.tankManager = null;

        this.ranking = [];
        this.max = 10;

        this.layout = {
            padding: 10,
            height: 20,
            gap: 10,
            textSize: 14,
            strokeWeight: 3,
            size: 10,
        };
    }

    pressed(x, y) {
        return
        const p = this.p;

        for (let i = 0; i < this.ranking.length; i++) {
            const tank = this.ranking[i];

            const itemY = this.layout.padding + i * (this.layout.height + this.layout.gap);

            const right = p.width - this.layout.padding;
            const left = right - ((tank.baseRadius * 4) * (this.layout.size / tank.baseRadius));

            if (
                x >= left &&
                x <= right &&
                y >= itemY &&
                y <= itemY + this.layout.height
            ) {
                return tank.get().id;
            }
        }

        return null;
    }

    set() {
        const p = this.p;
        const tanks = this.tankManager.tanks;

        this.ranking = tanks
            .filter(item => item.tank.active)
            .sort((a, b) => b.tank.totalExp - a.tank.totalExp)
            .slice(0, this.max)
            .map((item, index) => {
                item.tank.previewX = p.width - this.layout.padding - ((item.tank.baseRadius * 2) * (this.layout.size / item.tank.baseRadius));
                item.tank.previewY = this.layout.padding + (this.layout.height / 2) + (index * (this.layout.height + this.layout.gap));
                item.tank.previewScale = this.layout.size / item.tank.tank.radius;
                return item.tank;
            });
    }

    draw() {
        const p = this.p;

        p.push();
        p.resetMatrix();

        this.ranking.forEach((tank) => {
            tank.draw(true);

            p.textAlign(p.RIGHT, p.CENTER);
            p.textSize(this.layout.textSize);
            p.stroke(Color.name.stroke);
            p.strokeWeight(this.layout.strokeWeight);
            p.fill(Color.name.color);
            p.text(
                `${tank.name} - ${tank.totalExp >= 1000 ? (tank.totalExp / 1000).toFixed(1).replace(/\.0$/, '') + 'K' : tank.totalExp}`,
                tank.previewX - (this.layout.padding * 2) - ((tank.baseRadius) * (this.layout.size / tank.baseRadius)),
                tank.previewY
            );
        });

        p.pop();
    }
}
