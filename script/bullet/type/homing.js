export default class Homing {
    constructor(
        p,
        x,
        y,
        angle,
        target,
        speed,
        homing,
        range,
        duration,
        deceleration,
        radius,
    ) {
        this.p = p;
        this.x = x;
        this.y = y;
        this.angle = angle;
        this.target = target;
        this.speed = speed;
        this.homing = homing;
        this.range = range;
        this.duration = duration;
        this.deceleration = deceleration;
        this.radius = radius;

        this.count = 0;
    }

    move() {
        const target = this.target?.get();
        let angle = this.angle;

        if (target?.active) {
            const dx = target.x - this.x;
            const dy = target.y - this.y;

            const dot = dx * Math.cos(this.angle) +
                dy * Math.sin(this.angle);

            if (dot > 0) {
                angle = Math.atan2(dy, dx);
            } else {
                this.target = null;
            }
        }

        this.rotate(angle, 180);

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

    rotate(angle, speed) {
        let diff = angle - this.angle;

        diff = Math.atan2(Math.sin(diff), Math.cos(diff));

        this.angle += Math.max(
            -Math.PI / speed,
            Math.min(Math.PI / speed, diff)
        );

        this.angle = Math.atan2(
            Math.sin(this.angle),
            Math.cos(this.angle)
        );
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
