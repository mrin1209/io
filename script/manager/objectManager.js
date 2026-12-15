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
        targetSystem,
        spawnSystem,
    ) {
        this.p = p;
        this.objects = [];

        this.wallManager = wallManager;
        this.bulletManager = bulletManager;
        this.upgradeSystem = upgradeSystem;
        this.scoreSystem = scoreSystem;
        this.logSystem = logSystem;
        this.watchSystem = watchSystem;
        this.targetSystem = targetSystem;
        this.spawnSystem = spawnSystem;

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

            // if (object.search <= 0) {
            //     target = this.targetSystem.object(object);
            //     object.search = 60;
            // }

            if (object.shape.decompose <= 0) {
                object.active = false;
                let totalExp = object.totalExp;

                while (totalExp > 0) {
                    let exp = Math.floor(Math.random() * 1499);

                    if (exp === 0) {
                        exp = 1;
                    }

                    totalExp -= exp;

                    this.spawn({
                        x: object.x,
                        y: object.y,
                        totalExp: exp,
                    });
                }
            }

            object.run(
                this.wallManager,
                // target
            );
        }

        let watch;
        if (this.watchSystem.watch) {
            watch = this.watchSystem.watch.get();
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

                        if (watch && dataA.id === watch.id) {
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

                        if (watch && dataB.id === watch.id) {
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

                    bullet.owner.damage(bulletData, objectData);
                    if (object.hit(bulletData)) {
                        bullet.owner.kill(objectData);
                        object.death(bulletData);

                        if (watch && objectData.id === watch.id) {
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
        let index;
        let exp;

        if (target) {
            position = {
                x: target.x,
                y: target.y,
            };

            exp = target.totalExp;
        } else {
            position = this.spawnSystem.object();
            if (!position) return;

            let candidates;
            let weights;

            if (position.level === 1) {
                candidates = [0, 1, 2, 3];
                weights = [50, 40, 9, 1];
            } else if (position.level === 2) {
                candidates = [0, 1, 2, 3];
                weights = [1, 40, 50, 9];
            } else {
                candidates = [3, 4, 5];
                weights = [94, 5, 1];
            }

            let random = this.random.get() * weights.reduce((a, b) => a + b);

            index = candidates[candidates.length - 1];

            for (let i = 0; i < weights.length; i++) {
                random -= weights[i];

                if (random < 0) {
                    index = candidates[i];
                    break;
                }
            }
        }

        const object = new Object(
            this.p,
            position.x,
            position.y,
            index,
            exp
        );

        this.objects.push(object);

        return object;
    }


}