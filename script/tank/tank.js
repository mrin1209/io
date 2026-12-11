import Status from "../model/status.js";
import Color from "../config/color.js";
import Collision from "../core/collision.js";
import Bullet from "../bullet/bullet.js";
import Random from "../core/random.js";
import Config from "../config/config.js";

export default class Tank {
    constructor(param) {
        this.collision = new Collision();
        this.random = new Random();

        this.p = param.p;
        this.x = param.x;
        this.y = param.y;
        this.angle = param.angle ?? 0;
        this.vx = 0;
        this.vy = 0;
        this.rx = 0;
        this.ry = 0;
        this.mx = 0;
        this.my = 0;

        this.status = new Status();
        this.baseRadius = 15;

        this.tank = {
            speed  : 4,   // 移動速度
            maxSpeed: 2,   // 最大速度
            armor  : 100, // 機体体力
            power  : 25,  // 機体攻撃力
            penetration : 25, // 弾丸攻撃力
            acceleration: 1 / 30, // 機体加速率
            deceleration: 1 / 30, // 機体減速率
            zoom   : 1, // ズーム率
            radius : this.baseRadius,  // 機体半径
            regeneration: 600, // 再生時間
            heal: 0.1, // 再生力
            recoil : 1, // 接触反動
            healCount : 0,
            shotCount  : 1, // 発射間隔
            transparent: 255,
            transparentTimer: 300,
            transparentCount: 300,
            type: 'normal',
            move: 'tank',
        }

        this.gun = [
            {
                id: 1,
                x: 0,
                y: 0,
                angle: 0,
                shot: 0,
                reload : 36, // 連射速度
                aim    : 10, // 拡散角度
                length : 15,  // 砲身長さ
                radius : 10, // 砲身太さ
                count  : 1, // 同時発射数
                drones : [],
                recoil : 0.1, // 発射反動
            }
        ]

        this.bullet = [
            {
                id: 1,
                speed  : 4, // 弾丸速度
                homing  : 180, // 追尾
                armor  : 20, // 弾丸耐久力
                power  : 20, // 攻撃力
                penetration : 20, // 弾丸攻撃力
                duration: 150, // 初速持続時間
                deceleration: 2 / 30, // 減速率
                range  : 180, // 消滅時間
                radius   : 10, // 弾丸半径
                recoil : 0.1, // 着弾反動
                type: 'normal',
            }
        ]

        this.id = crypto.randomUUID();
        this.level = 0;
        this.exp = 0;
        this.totalExp = 0;
        this.upgradeToken = 0;
        this.updateToken = 0;
        this.tier = 1;

        this.previewScale = 1;
        this.previewX = 0;
        this.previewY = 0;

        this.active = true;
        this.invincible = 0;
        this.search = 0;
    }

    setup(param) {
        this.baseZoom = this.tank.zoom;

        this.baseStats = {
            tank: { ...this.tank },
            gun: this.gun.map(gun => ({ ...gun })),
            bullet: this.bullet.map(bullet => ({ ...bullet })),
        };

        if (param.status) {
            this.status = param.status;

            for (const item of this.status.items) {
                const [group, property] = item.key.split(".");

                if (group !== 'level') {
                    this.applyStatus(item, group, property, item.count);
                }
            }
        }

        this.id = param.id ?? this.id;
        this.name = param.name ?? this.name;
        this.type = param.type ?? this.type;
        this.upgradeToken = param.upgradeToken ?? this.upgradeToken;
        this.updateToken = param.updateToken ?? this.updateToken;
        this.tank.healCount = param.healCount ?? this.tank.healCount;
        this.exp = param.exp ?? this.exp;
        this.totalExp = param.totalExp ?? this.totalExp;
        this.tier = param.tier ?? this.tier;
        this.target = param.target ?? null;
        this.targets = param.targets ?? [];
        this.object = param.object ?? null;
        this.objects = param.objects ?? [];

        this.color = this.color ?? (this.type === 'player' ? Color.blue : Color.red);

        const health = param.health;

        for (let i = 0; i < (param.level ?? 0); i++) {
            this.levelUp(false);
        }

        this.tank.health = Math.min(
            health ?? this.tank.armor,
            this.tank.armor
        );
    }

    run() {
        if (this.invincible > 0) {
            this.invincible--;
        }

        if (this.search > 0) {
            this.search--;
        }

        if (this.tank.type === 'transparent') {
            if (this.tank.transparentCount > 0) {
                this.tank.transparentCount--;
                if (this.tank.transparent < 255) {
                    this.tank.transparent = Math.min(255, this.tank.transparent + 255 / 60);
                }
            } else {
                if (this.tank.transparent > 0) {
                    this.tank.transparent = Math.max(0, this.tank.transparent - 255 / 300);
                }
            }
        }

        for (const gun of this.gun) {
            switch (gun.type) {
                case 'auto': {
                    if (this.target && this.target.get().active && this.target.get().transparent > 0) {
                        const target = this.target.get();
                        const angle = Math.atan2(target.y - this.y, target.x - this.x);
                        gun.angle = this.rotate(gun, angle, 15);
                    }
                    break;
                }
            }
        }

        this.heal();
    }

    move(x, y, wallManager) {
        if (x || y) {
            this.tank.transparentCount = Math.min(
                this.tank.transparentCount + 2,
                this.tank.transparentTimer
            );
        }

        const dx = x * this.tank.speed;
        const dy = y * this.tank.speed;

        const approach = (current, target) => {
            if (current < target) {
                return Math.min(current + this.tank.acceleration, target);
            }

            if (current > target) {
                return Math.max(current - this.tank.acceleration, target);
            }

            return current;
        };

        let vx = approach(this.vx, dx);
        let vy = approach(this.vy, dy);

        if (x === 0) {
            vx = Math.abs(vx) <= this.tank.deceleration
                ? 0
                : vx - Math.sign(vx) * this.tank.deceleration;
        }

        if (y === 0) {
            vy = Math.abs(vy) <= this.tank.deceleration
                ? 0
                : vy - Math.sign(vy) * this.tank.deceleration;
        }

        const px = this.x;
        this.x += vx + this.rx;

        if (
            this.collision.outside(
                {
                    x: this.get().x,
                    y: this.get().y,
                    radius: this.baseRadius,
                }
            ) ||
            wallManager.check(
                {
                    x: this.get().x,
                    y: this.get().y,
                    radius: this.baseRadius,
                }
            )
        ) {
            this.x = px;
            vx = -vx * wallManager.get().recoil;
            this.rx = -this.rx * wallManager.get().recoil;
        }

        const py = this.y;
        this.y += vy + this.ry;

        if (
            this.collision.outside(
                {
                    x: this.get().x,
                    y: this.get().y,
                    radius: this.baseRadius,
                }
            ) ||
            wallManager.check(
                {
                    x: this.get().x,
                    y: this.get().y,
                    radius: this.baseRadius,
                }
            )
        ) {
            this.y = py;
            vy = -vy * wallManager.get().recoil;
            this.ry = -this.ry * wallManager.get().recoil;
        }

        this.vx = vx;
        this.vy = vy;

        this.rx = Math.abs(this.rx) <= this.tank.deceleration
            ? 0
            : this.rx - Math.sign(this.rx) * this.tank.deceleration;

        this.ry = Math.abs(this.ry) <= this.tank.deceleration
            ? 0
            : this.ry - Math.sign(this.ry) * this.tank.deceleration;
    }

    rotate(gun, angle, speed) {
        let diff = angle - gun.angle;

        diff = Math.atan2(Math.sin(diff), Math.cos(diff));

        const maxRotation = Math.PI / speed;

        return gun.angle + Math.max(
            -maxRotation,
            Math.min(maxRotation, diff)
        );
    }

    setTargets(tanks) {
        this.targets = tanks ?? [];
        this.search = 60;
    }

    setTarget(tank) {
        this.target = tank ?? null;
        this.search = 60;
    }

    setObject(objects) {
        this.objects = objects ?? [];
        this.search = 60;
    }

    setZoom(delta) {
        const zoomSpeed = 0.02;
        const value = delta < 0 ? zoomSpeed : -zoomSpeed;

        this.tank.zoom += value;
        this.baseZoom += value;
    }

    setMouse(x, y) {
        const zoom = Math.max(
            this.p.width / (Config.view.width / this.tank.zoom),
            this.p.height / (Config.view.height / this.tank.zoom)
        );

        this.mx = this.x + (x - this.p.width / 2) / zoom;
        this.my = this.y + (y - this.p.height / 2) / zoom;
    }

    resetMouse() {
        this.mx = null;
        this.my = null;
    }

    scan(target) {
        const halfWidth = Config.view.width / this.tank.zoom / 2;
        const halfHeight = Config.view.height / this.tank.zoom / 2;

        const dx = target.x - this.x;
        const dy = target.y - this.y;

        return Math.abs(dx) <= halfWidth &&
            Math.abs(dy) <= halfHeight;
    }

    shot(mx, my) {
        const bullets = [];

        if (!mx && !my) {
            const guns = this.gun.filter(gun =>
                gun.type !== 'auto' && gun.type !== 'drone'
            );

            if (this.gun.some(gun => gun.shot <= 0)) {
                for (const gun of guns) {
                    const i = this.gun.indexOf(gun);
                    gun.shot = this.baseStats.gun[i].shot;
                }
            }
        }

        for (const gun of this.gun) {
            if (gun.shot <= 0  && this.active) {
                const bullet = this.bullet.find(item => item.id === gun.id);

                let angle;

                if (gun.type === 'drone') {
                    gun.drones = gun.drones.filter(drone => drone.active);

                    if (gun.drones.length < 8) {
                        angle = this.angle + gun.angle * Math.PI / 180;
                    } else {
                        gun.shot++;
                        continue;
                    }
                } else if (gun.type === 'auto') {
                    if (this.target && this.target.get().active && this.target.get().transparent > 0) {
                        angle = gun.angle;
                    } else {
                        gun.shot++;
                        continue;
                    }
                } else {
                    if (mx && my) {
                        angle = this.angle + gun.angle * Math.PI / 180;
                    } else {
                        continue;
                    }
                }

                gun.shot = gun.reload;

                for (let i = 0; i < gun.count; i++) {
                    const x = this.x
                        + Math.cos(angle) * (this.tank.radius + gun.length - bullet.radius / 2)
                        - Math.sin(angle) * gun.y
                        + Math.cos(angle) * gun.x;

                    const y = this.y
                        + Math.sin(angle) * (this.tank.radius + gun.length - bullet.radius / 2)
                        + Math.cos(angle) * gun.y
                        + Math.sin(angle) * gun.x;

                    const aim = gun.aim / 2 * Math.PI / 180;
                    const spread = this.random.get(-aim, aim);

                    const add = this.add(x, y, angle + spread, bullet);

                    if (bullet.type === 'drone') {
                        gun.drones.push(add);
                    }

                    bullets.push(add);
                }

                this.rx = Math.max(-this.tank.maxSpeed, Math.min(this.tank.maxSpeed, this.rx - Math.cos(angle) * gun.recoil));
                this.ry = Math.max(-this.tank.maxSpeed, Math.min(this.tank.maxSpeed, this.ry - Math.sin(angle) * gun.recoil));
            }

            gun.shot -= this.tank.shotCount;
        }

        return bullets;
    }

    add(x, y, angle, bullet) {
        return new Bullet(
            this.p,
            x,
            y,
            this.vx,
            this.vy,
            angle,
            this,
            this.name,
            this.target,
            {
                ...bullet,
            },
        );
    }

    hit(target) {
        if (target.class === 'tank') {
            if (this.invincible > 0) return false;
            this.invincible = 30;

            const dx = this.x - target.x;
            const dy = this.y - target.y;
            const distance = Math.hypot(dx, dy);

            if (distance > 0) {
                this.rx += (dx / distance) * target.recoil;
                this.ry += (dy / distance) * target.recoil;
            }

            this.target = target.owner;

            this.tank.health -= target.power;
            this.tank.healCount = this.tank.regeneration;

            this.tank.transparentCount = this.tank.transparentTimer;
        }

        if (target.class === 'object') {
            if (this.invincible > 0) return false;
            this.invincible = 15;

            const dx = this.x - target.x;
            const dy = this.y - target.y;
            const distance = Math.hypot(dx, dy);

            if (distance > 0) {
                this.rx += (dx / distance) * target.recoil;
                this.ry += (dy / distance) * target.recoil;
            }
        }

        if (target.class === 'bullet') {
            this.rx = Math.max(-this.tank.maxSpeed, Math.min(this.tank.maxSpeed, this.rx + Math.cos(target.angle) * target.recoil));
            this.ry = Math.max(-this.tank.maxSpeed, Math.min(this.tank.maxSpeed, this.ry + Math.sin(target.angle) * target.recoil));

            this.target = target.owner;

            this.tank.health -= target.power;
            this.tank.healCount = this.tank.regeneration;

            this.tank.transparentCount = this.tank.transparentTimer;
        }

        return this.tank.health <= 0;
    }

    heal() {
        if (this.tank.health >= this.tank.armor) {
            this.tank.health = this.tank.armor;
            return;
        }

        if (this.tank.healCount > 0) {
            this.tank.healCount--;
            return;
        }

        this.tank.health = Math.min(
            this.tank.armor,
            this.tank.health + this.tank.heal
        );
    }

    getRequiredExp() {
        const level = this.level;

        return 100 + Math.round(
            (40 / 9) *
            Math.pow(1.06, level - 1) *
            Math.min(31, level)
        );
    }

    kill(target) {
        let exp = 0;

        if (target.class === 'object') {
            exp = target.totalExp + 100;
        }

        if (target.class === 'tank') {
            exp = target.totalExp + 100;
        }

        exp = Math.min(exp, 38518);

        this.exp += exp;
        this.totalExp += exp;

        if (this.target && target.id === this.target.get().id) {
            this.target = null;
        }

        while (this.exp >= this.getRequiredExp()) {
            this.exp -= this.getRequiredExp();
            this.levelUp();
        }
    }

    death(target) {
        this.active = false;

        if (this.type === 'player') {
            this.color = Color.red;
        }

        if (!target.active) {
            return true;
        }
    }

    levelUp(token = true) {
        this.level++;

        if (this.level <= 50) {
            this.tank.radius = this.baseRadius + this.level * 0.25;
            this.tank.zoom = this.baseZoom * Math.pow(this.baseRadius / this.tank.radius, 0.25);

            this.tank.recoil +=  0.01;
            this.tank.speed = Math.round((this.tank.speed - 0.01) * 100) / 100;
            this.tank.maxSpeed = Math.round((this.tank.maxSpeed + 0.01) * 100) / 100;
            this.tank.power = Math.round((this.tank.power + 0.5) * 100) / 100;
            this.tank.penetration = Math.round((this.tank.penetration + 0.5) * 100) / 100;
            this.tank.armor = Math.round((this.tank.armor + 2) * 100) / 100;
            this.tank.health = Math.min(this.tank.health + 2, this.tank.armor);
            this.tank.regeneration = Math.round((this.tank.regeneration - 2.4) * 100) / 100;
            this.tank.heal = Math.round((this.tank.heal + 0.002) * 1000) / 1000;

            if (token && this.level <= 45) {
                this.updateToken++;

                if (this.level % 10 === 0) {
                    this.upgradeToken++;
                }
            }
        }
    }

    upgrade(tank) {
        if (!this.upgradeToken) return false;
        this.upgradeToken--;
        this.tier++;

        return true;
    }

    update(status) {
        if (!this.updateToken) return false;

        const item = this.status.update(status.key);
        if (!item) return false;

        this.updateToken--;

        const [group, property] = status.key.split(".");

        this.applyStatus(item, group, property, 1);

        return true;
    }

    applyStatus(item, group, property, count) {
        if (group === "tank") {
            if (property === "count") {
                this.tank[property] = this.baseStats.tank[property] * (1 + item.rate * item.direction * item.count);
            } else {
                this.tank[property] = Math.round((this.tank[property] + item.rate * item.direction * count) * 100) / 100;
            }

            if (property === "armor") {
                this.tank.health = Math.min(this.tank.health + item.rate * item.direction * count, this.tank.armor);
                this.tank.regeneration = Math.max(0, this.tank.regeneration - 12 * count);
                this.tank.heal = Math.round((this.tank.heal + 0.01 * count) * 1000) / 1000;
            }

            if (property === "power") {
                this.tank.penetration = Math.round((this.tank.penetration + item.rate * item.direction * count) * 100) / 100;
            }

            if (property === "speed") {
                this.tank.maxSpeed = Math.round((this.tank.maxSpeed + item.rate * item.direction * count) * 100) / 100;
            }
        }

        if (group === "bullet") {
            for (let i = 0; i < this.bullet.length; i++) {
                this.bullet[i][property] = this.baseStats.bullet[i][property] * (1 + item.rate * item.direction * item.count);

                if (property === "armor") {

                }

                if (property === "power") {
                    this.bullet[i].penetration = this.baseStats.bullet[i].penetration * (1 + item.rate * item.direction * item.count);
                }

                if (property === "speed") {

                }
            }
        }

        if (Config.debug && group === "level") {
            this.totalExp += this.getRequiredExp();
            this.levelUp();
        }
    }

    draw(preview = false) {
        if (preview) {
            const p = this.p;

            p.push();

            p.translate(this.previewX, this.previewY);
            p.rotate(this.angle);
            p.scale(this.previewScale);

            p.rectMode(p.CORNER);

            p.stroke(...Color.gun.border);
            p.strokeWeight(3);
            p.fill(...Color.gun.fill);

            for (const gun of this.gun) {
                p.push();

                const rad = gun.angle * Math.PI / 180;
                const x = 0 * Math.cos(rad) - gun.y * Math.sin(rad);
                const y = gun.x * Math.sin(rad) + gun.y * Math.cos(rad);

                p.translate(x, y);
                p.rotate(rad);

                switch (gun.type) {
                    case 'normal':
                        p.rect(
                            0,
                            -gun.radius,
                            gun.length + this.tank.radius,
                            gun.radius * 2
                        );
                        break;
                    case 'wide':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius - gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length, gun.radius + gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius, gun.radius);
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'missile':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius - gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length, gun.radius + gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'highSpeed':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius + gun.length * Math.tan(gun.aim * 2 / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length, gun.radius - gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius, gun.radius);
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'shotgun':
                        p.rect(0, -gun.radius, this.tank.radius + gun.length / 2, gun.radius * 2);
                        p.beginShape();
                        p.vertex(this.tank.radius + gun.length / 2, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius - gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length, gun.radius + gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length / 2, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'trap':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, 0);
                        p.vertex(this.tank.radius, gun.radius);
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'megaTrap':
                        p.beginShape();
                        p.vertex(0, -this.tank.radius);
                        p.vertex(this.tank.radius, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, 0);
                        p.vertex(this.tank.radius, gun.radius);
                        p.vertex(0, this.tank.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'homing':
                        p.rect(0, -gun.radius, this.tank.radius + gun.length, gun.radius * 2);
                        p.circle(this.tank.radius - gun.radius * 0.5, 0, gun.radius * 3);
                        break;
                    case 'drone':
                        p.beginShape();
                        p.vertex(0, -this.tank.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, gun.radius);
                        p.vertex(0, this.tank.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'battleShip':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius * 0.5);
                        p.vertex(this.tank.radius + gun.length, gun.radius * 0.5);
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'smash':
                        p.fill(...Color.gun.border, this.tank.transparent);
                        p.noStroke();
                        p.beginShape();
                        const radius = (this.tank.radius + gun.length) / Math.cos(Math.PI / 6) + 1.5;
                        for (let i = 0; i < 6; i++) {
                            const angle = (Math.PI * 2 / 6) * i - Math.PI / 2;
                            p.vertex(
                                Math.cos(angle) * radius,
                                Math.sin(angle) * radius
                            );
                        }
                        p.endShape(p.CLOSE);
                        break;
                    case 'spike':
                        p.fill(...Color.gun.border, this.tank.transparent);
                        p.noStroke();
                        p.beginShape();
                        for (let i = 0; i < gun.count * 2; i++) {
                            const angle = Math.PI * i / gun.count - Math.PI / 2;
                            const radius = this.tank.radius + 1.5;
                            const halfAngle = Math.PI / gun.count;
                            p.vertex(
                                Math.cos(angle) * (i % 2 === 0
                                    ? radius * Math.cos(halfAngle) + 2 * radius * Math.sin(halfAngle) * Math.sqrt(3) / 2
                                    : radius),
                                Math.sin(angle) * (i % 2 === 0
                                    ? radius * Math.cos(halfAngle) + 2 * radius * Math.sin(halfAngle) * Math.sqrt(3) / 2
                                    : radius)
                            );
                        }
                        p.endShape(p.CLOSE);
                        break;
                    case 'landmine':
                        p.fill(...Color.gun.border, this.tank.transparent);
                        p.noStroke();
                        p.circle(0, 0, (this.tank.radius * 2) + (gun.length * 2) + 3);
                        break;
                    case 'beamSaber':
                        p.rect(
                            0,
                            -gun.radius,
                            gun.length + this.tank.radius,
                            gun.radius * 2
                        );
                        p.rect(
                            this.tank.radius,
                            -gun.length,
                            gun.radius / 2,
                            gun.length * 2
                        );


                }
                p.pop();
            }

            p.stroke(...this.color.border);
            p.strokeWeight(3);
            p.fill(...this.color.fill);
            p.circle(0, 0, this.tank.radius * 2);

            p.stroke(...Color.gun.border);
            p.strokeWeight(3);
            p.fill(...Color.gun.fill);

            for (const gun of this.gun) {
                if (gun.type !== 'auto') continue;

                p.push();
                p.rotate(gun.angle - this.angle);
                p.rect(0, -gun.radius, this.tank.radius, gun.radius * 2);
                p.circle(0, 0, gun.radius * 3);
                p.pop();
            }

            p.pop();

            return;
        } else {
            const p = this.p;
            const ctx = p.drawingContext;

            p.push();

            p.translate(this.x, this.y);
            p.rotate(this.angle);

            p.rectMode(p.CORNER);

            ctx.save();
            ctx.beginPath();

            const clipSize = this.tank.radius * 4 + 1000;

            ctx.rect(
                -clipSize,
                -clipSize,
                clipSize * 2,
                clipSize * 2
            );

            ctx.arc(
                0,
                0,
                this.tank.radius,
                0,
                Math.PI * 2,
                true
            );

            ctx.clip();

            p.stroke(...Color.gun.border, this.tank.transparent);
            p.strokeWeight(3);
            p.fill(...Color.gun.fill, this.tank.transparent);

            for (const gun of this.gun) {
                p.push();

                const rad = gun.angle * Math.PI / 180;
                const x = 0 * Math.cos(rad) - gun.y * Math.sin(rad);
                const y = gun.x * Math.sin(rad) + gun.y * Math.cos(rad);

                p.translate(x, y);
                p.rotate(rad);

                switch (gun.type) {
                    case 'normal':
                        p.rect(
                            0,
                            -gun.radius,
                            gun.length + this.tank.radius,
                            gun.radius * 2
                        );
                        break;
                    case 'wide':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius - gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length, gun.radius + gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius, gun.radius);
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'missile':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius - gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length, gun.radius + gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'highSpeed':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius + gun.length * Math.tan(gun.aim * 2 / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length, gun.radius - gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius, gun.radius);
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'shotgun':
                        p.rect(0, -gun.radius, this.tank.radius + gun.length / 2, gun.radius * 2);
                        p.beginShape();
                        p.vertex(this.tank.radius + gun.length / 2, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius - gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length, gun.radius + gun.length * Math.tan(gun.aim / 2 * Math.PI / 180));
                        p.vertex(this.tank.radius + gun.length / 2, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'trap':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, 0);
                        p.vertex(this.tank.radius, gun.radius);
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'megaTrap':
                        p.beginShape();
                        p.vertex(0, -this.tank.radius);
                        p.vertex(this.tank.radius, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, 0);
                        p.vertex(this.tank.radius, gun.radius);
                        p.vertex(0, this.tank.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'homing':
                        p.rect(0, -gun.radius, this.tank.radius + gun.length, gun.radius * 2);
                        p.circle(this.tank.radius - gun.radius * 0.5, 0, gun.radius * 3);
                        break;
                    case 'drone':
                        p.beginShape();
                        p.vertex(0, -this.tank.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, gun.radius);
                        p.vertex(0, this.tank.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'battleShip':
                        p.beginShape();
                        p.vertex(0, -gun.radius);
                        p.vertex(this.tank.radius + gun.length, -gun.radius * 0.5);
                        p.vertex(this.tank.radius + gun.length, gun.radius * 0.5);
                        p.vertex(0, gun.radius);
                        p.endShape(p.CLOSE);
                        break;
                    case 'smash':
                        p.fill(...Color.gun.border, this.tank.transparent);
                        p.noStroke();
                        p.beginShape();
                        const radius = (this.tank.radius + gun.length) / Math.cos(Math.PI / 6) + 1.5;
                        for (let i = 0; i < 6; i++) {
                            const angle = (Math.PI * 2 / 6) * i - Math.PI / 2;
                            p.vertex(
                                Math.cos(angle) * radius,
                                Math.sin(angle) * radius
                            );
                        }
                        p.endShape(p.CLOSE);
                        break;
                    case 'spike':
                        p.fill(...Color.gun.border, this.tank.transparent);
                        p.noStroke();
                        p.beginShape();
                        for (let i = 0; i < gun.count * 2; i++) {
                            const angle = Math.PI * i / gun.count - Math.PI / 2;
                            const radius = this.tank.radius + 1.5;
                            const halfAngle = Math.PI / gun.count;
                            p.vertex(
                                Math.cos(angle) * (i % 2 === 0
                                    ? radius * Math.cos(halfAngle) + 2 * radius * Math.sin(halfAngle) * Math.sqrt(3) / 2
                                    : radius),
                                Math.sin(angle) * (i % 2 === 0
                                    ? radius * Math.cos(halfAngle) + 2 * radius * Math.sin(halfAngle) * Math.sqrt(3) / 2
                                    : radius)
                            );
                        }
                        p.endShape(p.CLOSE);
                        break;
                    case 'landmine':
                        p.fill(...Color.gun.border, this.tank.transparent);
                        p.noStroke();
                        p.circle(0, 0, (this.tank.radius * 2) + (gun.length * 2) + 3);
                        break;
                    case 'beamSaber':
                        p.rect(
                            0,
                            -gun.radius,
                            gun.length + this.tank.radius,
                            gun.radius * 2
                        );
                        p.rect(
                            this.tank.radius,
                            -gun.length,
                            gun.radius / 2,
                            gun.length * 2
                        );


                }
                p.pop();
            }

            ctx.restore();

            p.stroke(...this.color.border, this.tank.transparent);
            p.strokeWeight(3);
            p.fill(...this.color.fill, this.tank.transparent);
            p.circle(0, 0, this.tank.radius * 2);

            p.stroke(...Color.gun.border, this.tank.transparent);
            p.strokeWeight(3);
            p.fill(...Color.gun.fill, this.tank.transparent);

            for (const gun of this.gun) {
                switch (gun.type) {
                    case 'auto':
                        p.rotate(gun.angle - this.angle);
                        p.rect(0, -gun.radius, this.tank.radius, gun.radius * 2);
                        p.circle(0, 0, gun.radius * 3);
                        break;
                }
            }

            p.pop();
        }
    }

    drawLight() {
        const p = this.p;

        let distance = 0;
        let currentSpeed = this.bullet.speed;

        for (let count = 1; count <= this.bullet.range; count++) {
            distance += currentSpeed;

            if (count >= this.bullet.range) break;

            if (count > this.bullet.duration) {
                currentSpeed = Math.max(
                    0,
                    currentSpeed - this.bullet.deceleration
                );
            }

            if (currentSpeed === 0) break;
        }

        distance = distance + this.bullet.radius + this.gun.length;

        const vx = Math.cos(this.angle) * this.bullet.speed + this.vx;
        const vy = Math.sin(this.angle) * this.bullet.speed + this.vy;

        const angle = Math.atan2(vy, vx);

        const radius = this.bullet.radius;

        const halfAngle =
            (this.gun.aim / 2) *
            Math.PI / 180 +
            Math.asin(Math.min(1, radius / distance)
        );

        const steps = 30;

        p.push();
        p.translate(this.x, this.y);

        p.noStroke();
        p.fill([...Color.light.fill]);

        p.beginShape();

        p.vertex(
            -Math.sin(angle) * radius,
            Math.cos(angle) * radius
        );

        p.vertex(
            Math.sin(angle) * radius,
            -Math.cos(angle) * radius
        );

        for (let i = 0; i <= steps; i++) {
            const a = angle - halfAngle
                + (2 * halfAngle * i / steps);

            p.vertex(
                Math.cos(a) * distance,
                Math.sin(a) * distance
            );
        }

        p.endShape(p.CLOSE);
        p.pop();
    }

    drawHealth() {
        if (this.tank.health >= this.tank.armor) return;

        const p = this.p;

        const width = this.tank.armor / 3.75;
        const height = 4;

        const maxHealth = this.tank.armor;
        const healthRate = Math.max(
            0,
            Math.min(1, this.tank.health / maxHealth)
        );

        p.push();
        p.translate(this.x, this.y);

        p.noStroke();
        p.fill(...Color.health.back, this.tank.transparent);
        p.rect(-width / 2, this.tank.radius + 6, width, height);

        p.fill(...Color.health.fill, this.tank.transparent);
        p.rect(-width / 2, this.tank.radius + 6, width * healthRate, height);

        p.pop();
    }

    drawName() {
        const p = this.p;

        const name = this.name ?? "Unknown";

        p.push();
        p.translate(this.x, this.y);

        p.textAlign(p.CENTER, p.CENTER);
        p.textSize(14);
        p.textStyle(p.BOLD);

        p.stroke(...Color.name.stroke, this.tank.transparent);
        p.strokeWeight(3);
        p.fill(...Color.name.color, this.tank.transparent);
        p.text(this.name, 0, -this.tank.radius - 12);

        p.pop();
    }

    get() {
        return {
            id: this.id,
            tank: this.constructor.name,
            class: 'tank',
            status: this.status,
            x: this.x,
            y: this.y,
            vx: this.vx,
            vy: this.vy,
            mx: this.mx,
            my: this.my,
            angle: this.angle,
            radius: this.tank.radius,
            zoom: this.tank.zoom,
            type: this.type,
            name: this.name,
            active: this.active,
            health: this.tank.health,
            healCount: this.tank.healCount,
            power: this.tank.power,
            armor: this.tank.armor,
            penetration : this.tank.penetration,
            recoil: this.tank.recoil,
            level: this.level,
            exp: this.exp,
            totalExp: this.totalExp,
            requiredExp: this.getRequiredExp(),
            upgradeToken: this.upgradeToken,
            updateToken: this.updateToken,
            tier: this.tier,
            target: this.target,
            targets: this.targets,
            owner: this,
            transparent: this.tank.transparent,
        }
    }
}