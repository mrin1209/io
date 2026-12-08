import Color from "../../config/color.js";

export default class Octagon {
    constructor(p) {
        this.p = p;

        this.color = Color.red;
        this.radius = 50;
        this.size = this.radius * 2;

        this.armor = 5000;
        this.power = 25;
        this.penetration = 200;
        this.recoil = 1.5;

        this.decompose = 600;
    }

    draw() {
        const p = this.p;
        const outerRadius = this.radius;
        const innerRadius = outerRadius * 0.4;

        p.beginShape();

        for (let i = 0; i < 10; i++) {
            const angle = (Math.PI * 2 / 10) * i - Math.PI / 2;
            const r = i % 2 === 0 ? outerRadius : innerRadius;

            p.vertex(
                Math.cos(angle) * r,
                Math.sin(angle) * r
            );
        }

        p.endShape(p.CLOSE);
    }
}