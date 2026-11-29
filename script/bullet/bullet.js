import Normal from "./type/normal.js";
import Trap from "./type/trap.js";

export default class Bullet {
    constructor(
        p,
        x,
        y,
        vx,
        vy,
        angle,
        owner,
        name,
        config
    ) {
        this.p = p;
        this.owner = owner;
        this.name = name;
        this.id = crypto.randomUUID();

        this.armor = config.armor;
        this.power = config.power;
        this.penetration = config.penetration;
        this.recoil = config.recoil;

        this.type = config.type;
        this.types = {
            normal: Normal,
            trap: Trap,
        };

        const BulletClass = this.types[config.type];

        this.bullet = new BulletClass(
            p,
            x,
            y,
            vx,
            vy,
            angle,
            config.speed,
            config.range,
            config.duration,
            config.deceleration,
            config.radius,
        )

        this.invincible = 0;
        this.active = true;
        this.collisions = new Set();
    }

    run() {
        if (this.invincible > 0) {
            this.invincible--;
        }

        if (!this.active) return;

        if (!this.bullet.move()) {
            this.active = false;
        }
    }

    draw() {
        const p = this.p;
        
        p.push();

        p.stroke(this.owner.color.border);
        p.strokeWeight(3);
        p.fill(this.owner.color.fill);

        this.bullet.draw();

        p.pop();
    }

    hit(target) {
        if (this.bullet.hit(this.owner.get(), target)) return;

        if (target.class !== "wall") {
            if (this.collisions.has(target.id)) return false;
            this.collisions.add(target.id);
        } else {
            if (this.invincible > 0) return false;
            this.invincible = 30;
        }

        const dx = this.bullet.x - target.x;
        const dy = this.bullet.y - target.y;
        const distance = Math.hypot(dx, dy);

        if (distance > 0) {
            this.bullet.vx += (dx / distance) * target.recoil;
            this.bullet.vy += (dy / distance) * target.recoil;
        }

        this.armor -= target.penetration;

        return this.armor <= 0;
    }

    kill(target) {
        return true;
    }

    death(target) {
        this.active = false;
    }

    get() {
        return {
            id: this.id,
            class: 'bullet',
            x: this.bullet.x,
            y: this.bullet.y,
            vx: this.bullet.vx,
            vy: this.bullet.vy,
            angle: this.bullet.angle,
            speed: this.bullet.speed,
            radius: this.bullet.radius,
            owner: this.owner,
            name: this.name,
            active: this.active,
            power: this.power,
            armor: this.armor,
            penetration: this.penetration,
            recoil: this.recoil,
            type: this.type,
        }
    }
}
