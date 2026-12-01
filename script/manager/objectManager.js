import Collision from "../core/collision.js";
import Object from "../object/object.js";
import Config from "../config/config.js";
import Random from "../core/random.js";

export default class ObjectManager {
    constructor(
        p,
        wallManager,
        bulletManager,
        upgradeSystem,
        scoreSystem,
        logSystem,
        watchSystem,
    ) {
        this.p = p;
        this.objects = [];

        this.wallManager = wallManager;
        this.bulletManager = bulletManager;
        this.upgradeSystem = upgradeSystem;
        this.scoreSystem = scoreSystem;
        this.logSystem = logSystem;
        this.watchSystem = watchSystem;

        this.collision = new Collision();
        this.random = new Random();
    }

    setup() {
        while (this.objects.length < Config.object.max) {
            this.spawn();
        }
    }

    run() {
        if (
            this.objects.length < Config.object.max &&
            this.random.get() < Config.object.spawn
        ) {
            this.spawn();
        }

        // オブジェクト処理
        for (const object of this.objects) {
            let target = null;

            if (object.search <= 0) {
                target = this.target(object);
                object.search = 60;
            }

            object.run(
                this.wallManager,
                target
            );
        }

        // オブジェクト同士の衝突判定
        for (let i = 0; i < this.objects.length; i++) {
            const objectA = this.objects[i];
            const dataA = objectA.get();
            if (!dataA.active) continue;
            for (let j = i + 1; j < this.objects.length; j++) {
                const objectB = this.objects[j];
                const dataB = objectB.get();
                if (!dataB.active) continue;

                if (this.collision.circleCircle(dataA, dataB)) {
                    if (objectA.hit(dataB)) {
                        objectB.kill(dataA);
                        objectA.death(dataB);

                        if (this.watchSystem.watch && dataA.id === this.watchSystem.watch.get().id) {
                            this.watchSystem.changeWatch(objectB);
                        }

                        if (objectB.shapeIndex === objectB.shapes.length - 1) {
                            if (!objectB.lastShape && !objectA.lastShape) {
                                objectB.lastShape = true;
                                this.logSystem.object(dataB);
                            }
                        }
                    } else if (objectB.hit(dataA)) {
                        objectA.kill(dataB);
                        objectB.death(dataA);

                        if (this.watchSystem.watch && dataB.id === this.watchSystem.watch.get().id) {
                            this.watchSystem.changeWatch(objectA);
                        }

                        if (objectA.shapeIndex === objectA.shapes.length - 1) {
                            if (!objectA.lastShape && !objectB.lastShape) {
                                objectA.lastShape = true;
                                this.logSystem.object(dataA);
                            }
                        }
                    }
                }
            }
        }
        
        // オブジェクトと弾丸の衝突処理
        for (const object of this.objects) {
            const objectData = object.get();
            if (!objectData.active) continue;
            for (const bullet of this.bulletManager.bullets) {
                const bulletData = bullet.get();
                if (!bulletData.active) continue;

                if (this.collision.circleCircle(bulletData, objectData)) {
                    if (bullet.collisions.has(objectData.id)) continue;

                    if (bullet.hit(objectData)) {
                        bullet.death();
                    }

                    if (object.hit(bulletData)) {
                        bullet.owner.kill(objectData);
                        object.death(bulletData);

                        if (this.watchSystem.watch && objectData.id === this.watchSystem.watch.get().id) {
                            this.watchSystem.changeWatch(bullet.owner);
                        }

                        this.scoreSystem.set();

                        if (bullet.owner.get().type === 'player') {
                            this.upgradeSystem.set(bullet.owner);
                        }
                    }
                } else {
                    bullet.collisions.delete(objectData.id);
                }
            }
        }

        this.remove();
    }

    remove() {
        this.objects = this.objects.filter(
            object => object.get().active
        );

        this.bulletManager.bullets = this.bulletManager.bullets.filter(
            bullet => bullet.get().active
        );
    }

    draw(view) {
        for (const object of this.objects) {
            const objectData = object.get();
            if (
                objectData.x + objectData.radius < view.left ||
                objectData.x - objectData.radius > view.right ||
                objectData.y + objectData.radius < view.top ||
                objectData.y - objectData.radius > view.bottom
            ) continue;
            object.draw();
        }
    }
    

    spawn(target) {
        let position;
        let exp;

        if (target) {
            position = {
                x: target.x,
                y: target.y,
            };

            exp = target.totalExp;
        } else {
            position = this.spawnPosition();
            if (!position) return;

            let candidates;
            let weights;

            if (position.level === 1) {
                candidates = [0, 50, 150, 350];
                weights = [50, 40, 9, 1];
            } else if (position.level === 2) {
                candidates = [0, 50, 150, 350];
                weights = [1, 40, 50, 9];
            } else {
                candidates = [350, 750, 1550];
                weights = [94, 5, 1];
            }

            let random = this.random.get() * weights.reduce((a, b) => a + b);

            exp = candidates[candidates.length - 1];

            for (let i = 0; i < weights.length; i++) {
                random -= weights[i];

                if (random < 0) {
                    exp = candidates[i];
                    break;
                }
            }
        }

        const object = new Object(
            this.p,
            position.x,
            position.y,
            exp
        );

        this.objects.push(object);

        return object;
    }

    spawnPosition() {
        const maxAttempts = 1;

        const wallRadius = 50;
        const objectRadius = 50;

        const centerX = Config.map.width / 2;
        const centerY = Config.map.height / 2;

        const areaW = Config.area.width;
        const areaH = Config.area.height;

        const spawnW = Config.spawn.width;
        const spawnH = Config.spawn.height;

        for (let i = 0; i < maxAttempts; i++) {
            const x = this.random.get() * (Config.map.width - wallRadius * 2) + wallRadius;
            const y = this.random.get() * (Config.map.height - wallRadius * 2) + wallRadius;

            if (this.collision.outside({x, y, radius: wallRadius})) continue;
            if (this.wallManager.check({x, y, radius: wallRadius})) continue;

            const overlapsObject = this.objects.some(object =>
                this.collision.circleCircle({x, y, radius: objectRadius}, object.get())
            );

            if (overlapsObject) continue;

            const dx = Math.abs(x - centerX);
            const dy = Math.abs(y - centerY);

            let level;

            if (dx <= areaW / 2 && dy <= areaH / 2) {
                level = 3;
            } else if (dx <= spawnW / 2 && dy <= spawnH / 2) {
                level = 2;
            } else {
                level = 1;
            }

            return {
                x: x,
                y: y,
                level,
            };
        }

        return null;
    }

    target(object) {
        const { id, x, y, zoom } = object.get();

        const halfWidth = Config.view.width / zoom / 2;
        const halfHeight = Config.view.height / zoom / 2;

        let nearest = null;
        let minDistance = Infinity;

        for (const target of this.objects) {
            const targetData = target.get();

            if (targetData.id === id) continue;
            if (!targetData.active) continue;

            const dx = targetData.x - x;
            const dy = targetData.y - y;

            if (Math.abs(dx) > halfWidth) continue;
            if (Math.abs(dy) > halfHeight) continue;

            const distance = dx * dx + dy * dy;

            if (distance < minDistance) {
                minDistance = distance;
                nearest = targetData;
            }
        }

        return nearest;
    }
}