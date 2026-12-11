export default class BattleShip {
    constructor(
        p,
        x,
        y,
        vx,
        vy,
        angle,
        owner,
        speed,
        range,
        duration,
        deceleration,
        radius,
    ) {
        this.p = p;
        this.x = x;
        this.y = y;
        this.mx = null;
        this.my = null;
        this.vx = 0;
        this.vy = 0;
        this.rx = vx;
        this.ry = vy;
        this.angle = angle;
        this.owner = owner;
        this.speed = speed;
        this.range = range;
        this.duration = duration;
        this.deceleration = deceleration;
        this.radius = radius;

        this.count = 0;
    }

    move() {
        const owner = this.owner.get();

        if (!owner?.active) {
            return false;
        }

        let x;
        let y;

        if (owner.mx && owner.my) {
            this.mx = owner.mx;
            this.my = owner.my;

            x = this.mx;
            y = this.my;
        } else if (this.target && this.target.get().active && this.target.get().transparent > 0) {
            const target = this.target.get();
            x = target.x;
            y = target.y;
        }

        const dx = x - this.x;
        const dy = y - this.y;
        const distance = Math.hypot(dx, dy);

        if (distance > 0) {
            const targetVx = dx / distance * this.speed;
            const targetVy = dy / distance * this.speed;

            this.vx += Math.max(
                -this.deceleration,
                Math.min(this.deceleration, targetVx - this.vx)
            );

            this.vy += Math.max(
                -this.deceleration,
                Math.min(this.deceleration, targetVy - this.vy)
            );
        }

        if (this.vx !== 0 || this.vy !== 0) {
            this.angle = Math.atan2(this.vy, this.vx);
        }

        this.x += this.vx + this.rx;
        this.y += this.vy + this.ry;

        this.rx = Math.abs(this.rx) <= this.deceleration
            ? 0
            : this.rx - Math.sign(this.rx) * this.deceleration;

        this.ry = Math.abs(this.ry) <= this.deceleration
            ? 0
            : this.ry - Math.sign(this.ry) * this.deceleration;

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
        p.rotate(this.angle);

        p.triangle(
            r, 0,
            -r / 2, -r * Math.sqrt(3) / 2,
            -r / 2, r * Math.sqrt(3) / 2,
        );
    }
}
