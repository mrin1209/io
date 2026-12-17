import Color from "../config/color.js";

export default class Result {
    constructor(p) {
        this.p = p;
        this.player = null;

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

    update(player) {
        this.player = player.result;
    }

    remove() {
        if (!this.player) return;
        this.player = null;
    }

    draw() {
        if (!this.player) return;

        const p = this.p;
        const y = ((p.height / 2)  / 2);

        const colors = [
            Color.blue,
            Color.green,
            Color.yellow,
            Color.red,
        ];

        p.push();
        p.resetMatrix();

        p.fill(0, 0, 0, 100);
        p.noStroke();
        p.rect(0, 0, p.width, p.height);

        p.stroke(Color.upgrade.stroke);
        p.strokeWeight(this.layout.strokeWeight);
        p.fill(colors[this.player.tank.tier - 1].fill);
        p.rect(
            (p.width / 2) - this.layout.width / 2,
            y - (this.layout.height / 2),
            this.layout.width,
            this.layout.height,
        );

        p.push();
        p.translate(p.width / 2, y);
        this.player.tank.previewScale = this.layout.size / this.player.tank.get().radius,
        this.player.tank.draw(true);
        this.player.tank.drawName(true);

        p.pop();

        p.stroke(Color.name.stroke);
        p.strokeWeight(this.layout.strokeWeight);
        p.fill(Color.name.color);
        p.textSize(this.layout.textSize);
        p.textAlign(p.CENTER, p.TOP);
        p.textStyle(p.BOLD);
        p.text(
            `TIME : ${this.player.time}`,
            p.width / 2,
            y + (this.layout.height / 2) + this.layout.gap * 2,
        );

        p.text(
            `KILL : ${this.player.kill}`,
            p.width / 2,
            y + (this.layout.height / 2) + this.layout.gap * 4,
        );

        p.text(
            `EXP : ${this.player.exp}`,
            p.width / 2,
            y + (this.layout.height / 2) + this.layout.gap * 6,
        );

        const columns = 8;
        const rows = Math.min(2, Math.ceil(this.player.tanks.length / columns));

        if (this.player.tanks.length) {
            p.textAlign(p.CENTER, p.BOTTOM);
            p.text(
                `KILL TANKS`,
                p.width / 2,
                p.height - (this.layout.gap) - ((this.layout.height + this.layout.gap) * rows),
            );
        }

        this.player.tanks.forEach((tank, index) => {
            const row = Math.floor(index / columns);
            const column = index % columns;
            if (row >= 2) return;

            const count = Math.min(columns, this.player.tanks.length - row * columns);
            const total = count * (this.layout.width + this.layout.gap) - this.layout.gap;

            const x = (p.width - total) / 2 + column * (this.layout.width + this.layout.gap);
            const y = p.height - this.layout.padding - this.layout.height - (rows - row - 1) * (this.layout.height + this.layout.gap);
            const color = colors[tank.tier - 1];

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
    }
}