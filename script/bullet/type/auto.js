export default class Auto {
    constructor(
        p,
        x,
        y,
        angle,
        speed,
        range,
        duration,
        deceleration,
        radius,
    ) {
        this.p = p;
        this.x = x;
        this.y = y;
        this.angle = angle;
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

        this.count++;

        if (this.count >= this.range) {
            return false;
        }

        if (this.count > this.duration) {
            this.speed = Math.max(0, this.speed - this.deceleration);
        }

        return true;
    }

    hit(owner, target) {
        if (target.class === 'bullet') {
            return owner.id === target.owner.get().id;
        }

        return false;
    }

    draw() {
        const p = this.p;

        p.circle(
            this.x,
            this.y,
            this.radius * 2,
        );
    }
}
