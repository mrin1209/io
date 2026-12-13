import Color from "../config/color.js";
import Collision from "../core/collision.js";
import Circle from "./shape/circle.js";
import Triangle from "./shape/triangle.js";
import Square from "./shape/square.js";
import Pentagon from "./shape/pentagon.js";
import Hexagon from "./shape/hexagon.js";
import Heptagon from "./shape/heptagon.js";
import Octagon from "./shape/octagon.js";
import Star from "./shape/star.js";
import Random from "../core/random.js";

export default class Object {
    constructor(p, x, y, shapeIndex = 0, exp) {
        this.random = new Random();

        this.id = crypto.randomUUID();
        this.p = p;
        this.x = x;
        this.y = y;

        this.object = {
            angle: this.random.get() * Math.PI * 2,
            rotationSpeed: (0.0025 + this.random.get() * 0.005) * (this.random.get() < 0.5 ? -1 : 1),
            power: 5,
            speed: 0.1 + this.random.get() * 0.15,
            maxSpeed: 1,
            deceleration: 0.005,
            regeneration: 0,
            zoom: 2.5,
        }

        const direction = this.random.get() * Math.PI * 2;
        this.rx = Math.cos(direction) * this.object.speed;
        this.ry = Math.sin(direction) * this.object.speed;

        this.shapes = [
            new Circle(p),
            new Triangle(p),
            new Square(p),
            new Pentagon(p),
            new Hexagon(p),
            new Heptagon(p),
            new Octagon(p),
            // new Star(p),
        ];

        this.shapeIndex = 0;
        this.shape = this.shapes[this.shapeIndex];

        this.level = 1;
        this.lastShape = false;

        if (exp) {
            this.exp = exp;
            this.totalExp = exp;

            while (this.exp >= this.getRequiredExp()) {
                this.exp -= this.getRequiredExp();
                this.levelUp();
            }
        } else {
            this.exp = 0;
            this.totalExp = 0;

            while (this.shapeIndex < shapeIndex) {
                this.totalExp += this.getRequiredExp()
                this.levelUp();
            }
        }

        this.object.health = this.shape.armor;

        this.active = true;
        this.invincible = 0;
        // this.search = 0;

        this.collision = new Collision();
    }

    run(
        wallManager,
        // target
    ) {
        if (this.invincible > 0) {
            this.invincible--;
        }

        // if (this.search > 0) {
        //     this.search--;
        // }

        if (this.shape.decompose) {
            if (this.shape.decompose > 0) {
                this.shape.decompose--;
            }
        }

        this.object.angle += this.object.rotationSpeed;

        this.heel();

        this.move(
            wallManager,
            // target
        );
    }

    draw() {
        const p = this.p;

        this.drawHealth();

        p.push();
        p.translate(this.x, this.y);
        p.rotate(this.object.angle);
        p.rectMode(p.CENTER);
        p.stroke(this.shape.color.border);
        p.strokeWeight(2);
        p.fill(this.shape.color.fill);

        this.shape.draw();

        p.pop();
    }

    move(
        wallManager,
        // target
    ) {
        const px = this.x;
        const py = this.y;

        // if (target) {
        //     const dx = target.x - this.x;
        //     const dy = target.y - this.y;
        //
        //     const distance = Math.hypot(dx, dy);
        //
        //     if (distance > 0) {
        //         this.x += (dx / distance) * this.object.speed * 1.2;
        //         this.y += (dy / distance) * this.object.speed * 1.2;
        //     }
        // }

        this.x += this.rx;

        if (
            this.collision.outside(this.get()) ||
            wallManager.check(this.get())
        ) {
            this.x = px;
            this.rx *= -1;
        }

        this.y += this.ry;

        if (
            this.collision.outside(this.get()) ||
            wallManager.check(this.get())
        ) {
            this.y = py;
            this.ry *= -1;
        }

        const speed = Math.hypot(this.rx, this.ry);

        if (speed > this.object.speed) {
            const nextSpeed = Math.max(
                this.object.speed,
                speed - this.object.deceleration
            );

            const rate = nextSpeed / speed;

            this.rx *= rate;
            this.ry *= rate;
        }
    }

    hit(target) {
        if (target.class === 'bullet') {
            this.rx = Math.max(-this.object.maxSpeed, Math.min(this.object.maxSpeed, this.rx + Math.cos(target.angle) * target.recoil));
            this.ry = Math.max(-this.object.maxSpeed, Math.min(this.object.maxSpeed, this.ry + Math.sin(target.angle) * target.recoil));

            if (target.owner.active) {
                this.object.health -= target.power;
            } else {
                this.object.health = Math.max(1, this.object.health - target.power);
            }

            if (this.shape.decompose) {
                this.shape.decompose -= target.power;
            }
        }

        if (target.class === 'tank') {
            const dx = this.x - target.x;
            const dy = this.y - target.y;
            const distance = Math.hypot(dx, dy);

            if (distance > 0) {
                this.rx = Math.max(
                    -this.object.maxSpeed,
                    Math.min(this.object.maxSpeed, this.rx + (dx / distance) * target.recoil)
                );

                this.ry = Math.max(
                    -this.object.maxSpeed,
                    Math.min(this.object.maxSpeed, this.ry + (dy / distance) * target.recoil)
                );
            }

            if (
                target.move === "smash" ||
                target.move === "rocket"
            ) {
                if (this.invincible > 0) return false;
                this.invincible = 15;

                if (target.active) {
                    this.object.health -= target.power;
                } else {
                    this.object.health = Math.max(1, this.object.health - target.power);
                }
            }
        }

        if (target.class === 'object') {
            const dx = this.x - target.x;
            const dy = this.y - target.y;
            const distance = Math.hypot(dx, dy);

            if (distance > 0) {
                this.rx = Math.max(
                    -this.object.maxSpeed,
                    Math.min(this.object.maxSpeed, this.rx + (dx / distance) * target.recoil)
                );

                this.ry = Math.max(
                    -this.object.maxSpeed,
                    Math.min(this.object.maxSpeed, this.ry + (dy / distance) * target.recoil)
                );
            }

            // if (this.invincible > 0) return false;
            // this.invincible = 15;
            //
            // if (target.active) {
            //     this.object.health -= target.power;
            // } else {
            //     this.object.health = Math.max(1, this.object.health - target.power);
            // }
        }

        this.object.regeneration = 300;

        return this.object.health <= 0;
    }

    heel() {
        if (this.object.health >= this.shape.armor) {
            this.object.health = this.shape.armor;
            return;
        }

        if (this.object.regeneration > 0) {
            this.object.regeneration--;
            return;
        }

        this.object.health = Math.min(
            this.shape.armor,
            this.object.health + this.shape.armor / 300
        );
    }

    kill(target) {
        if (target.class === 'object') {
            this.exp += target.totalExp + 100;
            this.totalExp += target.totalExp + 100;
        }

        if (target.class === 'tank') {
            this.exp += target.totalExp + 100;
            this.totalExp += target.totalExp + 100;
        }

        while (this.exp >= this.getRequiredExp()) {
            this.exp -= this.getRequiredExp();
            this.levelUp();
        }
    }

    death(target) {
        this.active = false;
    }

    getRequiredExp() {
        return 100 * Math.pow(2, this.level - 1);
    }

    levelUp() {
        this.level++;

        if (this.shapeIndex >= this.shapes.length - 1) {
            this.shape.armor += 50;
            this.shape.power += 10;
            this.shape.penetration += 10;
            this.shape.radius += 2;
        } else {
            this.shapeIndex++;
            this.shape = this.shapes[this.shapeIndex];
        }
    }

    drawHealth() {
        if (this.object.health >= this.shape.armor) return;

        const p = this.p;

        const width = this.shape.radius * 2;
        const height = 4;

        const healthRate = Math.max(
            0,
            Math.min(1, this.object.health / this.shape.armor)
        );

        const x = -width / 2;
        const y = this.shape.size / 2 + 8;

        p.push();
        p.translate(this.x, this.y);

        p.noStroke();

        p.fill(Color.health.back);
        p.rect(x, y, width, height);

        p.fill(Color.health.fill);
        p.rect(x, y, width * healthRate, height);

        p.pop();
    }

    get() {
        return {
            id: this.id,
            class: 'object',
            name: this.shape.constructor.name,
            x: this.x,
            y: this.y,
            recoil: this.shape.recoil,
            radius: this.shape.radius,
            active: this.active,
            speed: this.object.speed,
            power: this.shape.power,
            armor: this.shape.armor,
            penetration : this.shape.penetration,
            level: this.level,
            exp: this.exp,
            totalExp: this.totalExp,
            requiredExp: this.getRequiredExp(),
            zoom: this.object.zoom,
            transparent: 255,
        }
    }


}