import Random from "../../core/random.js";

export default class Trap {
    constructor(
        p,
        x,
        y,
        vx,
        vy,
        angle,
        speed,
        range,
        duration,
        deceleration,
        radius,
    ) {
        this.random = new Random();

        this.p = p;
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.rx = 0;
        this.ry = 0;
        this.angle = angle;
        this.drawAngle = this.random.get() * Math.PI * 2;
        this.speed = speed;
        this.range = range;
        this.duration = duration;
        this.deceleration = deceleration;
        this.radius = radius;

        this.count = 0;
    }

    move() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.x += this.rx;
        this.y += this.ry;

        this.count++;

        if (this.count >= this.range) {
            return false;
        }

        if (this.count > this.duration) {
            this.speed = Math.max(0, this.speed - this.deceleration);
        }

        this.rx = Math.abs(this.rx) <= this.deceleration
            ? 0
            : this.rx - Math.sign(this.rx) * this.deceleration;

        this.ry = Math.abs(this.ry) <= this.deceleration
            ? 0
            : this.ry - Math.sign(this.ry) * this.deceleration;

        return true;
    }

    hit(owner, target) {
        if (target.class === 'bullet') {
            const dx = this.x - target.x;
            const dy = this.y - target.y;
            const distance = Math.hypot(dx, dy);

            if (distance > 0) {
                this.rx += (dx / distance) * target.recoil;
                this.ry += (dy / distance) * target.recoil;
            }

            return owner.id === target.owner.get().id;
        }

        return false;
    }

    draw() {
        const p = this.p;
        const r = this.radius;

        p.translate(this.x, this.y);
        p.rotate(this.drawAngle);

        p.triangle(
            r, 0,
            -r / 2, -r * Math.sqrt(3) / 2,
            -r / 2, r * Math.sqrt(3) / 2,
        );
    }
}
