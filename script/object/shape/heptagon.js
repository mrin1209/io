import Color from "../../config/color.js";

export default class Heptagon {
    constructor(p) {
        this.p = p;

        this.color = Color.pink;
        this.radius = 35;
        this.size = this.radius * 2;

        this.armor = 1000;
        this.power = 15;
        this.penetration = 100;
        this.recoil = 1.2;

        this.decompose = 3600;
    }

    draw() {
        const p = this.p;
        const r = this.radius;

        p.beginShape();

        for (let i = 0; i < 7; i++) {
            const angle = (Math.PI * 2 / 7) * i - Math.PI / 2;

            p.vertex(
                Math.cos(angle) * r,
                Math.sin(angle) * r
            );
        }

        p.endShape(p.CLOSE);
    }
}