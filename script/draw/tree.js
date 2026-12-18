import Color from "../config/color.js";
import Tanks from "../config/tanks.js";

export default class Tree {
    constructor(p) {
        this.p = p;

        this.layout = {
            padding: 10,
            width: 80,
            height: 80,
            gap: 10,
            textSize: 14,
            strokeWeight: 1,
            size: 15,
        };

        this.tanks = {};

        this.radius = {
            2: 50,
            3: 120,
            4: 185,
            5: 235,
        };

        this.size = {
            2: 10,
            3: 7.5,
            4: 5,
        };

        this.colors = [
            Color.blue,
            Color.red,
            Color.yellow,
            Color.green
        ];

        this.rotation = 0;
        this.rotationSpeed = 0.001;

        this.isVisible = false;
        this.progress = 0;
        this.progressSpeed = 0.025;

        this.create();
    }

    create() {
        for (const [tier, groups] of Object.entries(Tanks)) {
            this.tanks[tier] = {};

            const count = Object.values(groups).reduce((sum, tanks) => sum + Object.keys(tanks).length, 0);
            let index = 0;

            for (const [group, tanks] of Object.entries(groups)) {
                this.tanks[tier][group] = {};

                for (const [name, TankClass] of Object.entries(tanks)) {
                    const offset = Math.PI / 6;
                    const angle = (Math.PI * 2 * (index + 0.5)) / count + offset;

                    const tank = new TankClass({
                        p: this.p,
                        x: Math.cos(angle) * (this.radius[tier] + ((this.radius[Number(tier) + 1] - this.radius[tier]) / 2)),
                        y: Math.sin(angle) * (this.radius[tier] + ((this.radius[Number(tier) + 1] - this.radius[tier]) / 2)),
                        angle: angle,
                        level: (tier - 1) * 10,
                        type: "player",
                        name: name,
                        tier: tier,
                    });

                    this.tanks[tier][group][name] = tank;
                    tank.previewScale = this.size[tier] / tank.get().radius;
                    index++;
                }
            }
        }
    }

    draw() {
        const p = this.p;

        // 拡大・縮小
        this.progress = Math.max(0, Math.min(
            1,
            this.progress + (this.isVisible ? this.progressSpeed : -this.progressSpeed)
        ));

        // 完全に非表示なら描画しない
        if (this.progress <= 0) return;

        const progress = 1 - Math.pow(1 - this.progress, 3);

        p.push();
        p.translate(p.width / 2, p.height / 2);

        this.rotation += this.rotationSpeed;
        p.rotate(this.rotation);

        p.scale(progress);

        const drawRing = (inner, outer, count = 96) => {
            const colors = this.colors;

            // 区画の背景
            for (let i = 0; i < count; i++) {
                const offset = Math.PI / 6;

                const a1 = p.TWO_PI * i / count + offset;
                const a2 = p.TWO_PI * (i + 1) / count + offset;

                const color = colors[i % colors.length];

                p.fill(...color.fill);
                p.noStroke();

                p.beginShape();

                for (let j = 0; j <= 8; j++) {
                    const a = a1 + (a2 - a1) * j / 8;
                    p.vertex(Math.cos(a) * outer, Math.sin(a) * outer);
                }

                for (let j = 8; j >= 0; j--) {
                    const a = a1 + (a2 - a1) * j / 8;
                    p.vertex(Math.cos(a) * inner, Math.sin(a) * inner);
                }

                p.endShape(p.CLOSE);
            }

            // 外周・内周
            p.noFill();
            p.stroke(...Color.upgrade.stroke);
            p.strokeWeight(this.layout.strokeWeight);

            p.circle(0, 0, outer * 2);
            p.circle(0, 0, inner * 2);

            // 仕切り線
            for (let i = 0; i < count; i++) {
                const offset = Math.PI / 6;
                const angle = p.TWO_PI * i / count + offset;

                p.line(
                    Math.cos(angle) * inner,
                    Math.sin(angle) * inner,
                    Math.cos(angle) * outer,
                    Math.sin(angle) * outer
                );
            }
        };

        // リング描画
        drawRing(this.radius[2], this.radius[3], 6);
        drawRing(this.radius[3], this.radius[4], 24);
        drawRing(this.radius[4], this.radius[5], 96);

        // タンク描画
        for (const groups of Object.values(this.tanks)) {
            for (const tanks of Object.values(groups)) {
                for (const tank of Object.values(tanks)) {
                    p.push();
                    p.translate(tank.x, tank.y);
                    tank.draw(true);
                    p.pop();
                }
            }
        }

        p.pop();
    }
}