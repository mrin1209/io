import Cpu from "../entity/cpu.js";
import Player from "../entity/player.js";
import Collision from "../core/collision.js";
import Config from "../config/config.js";
import Single from "../tank/tier1/Single.js";
import Random from "../core/random.js";

export default class TankManager {
    constructor(
        p,
        bulletManager,
        objectManager,
        wallManager,
        upgradeSystem,
        scoreSystem,
        logSystem,
        watchSystem,
        targetSystem,
        spawnSystem,
        resultSystem,
    ) {
        this.p = p;
        this.tanks = [];

        this.bulletManager = bulletManager;
        this.objectManager = objectManager;
        this.wallManager = wallManager
        this.upgradeSystem = upgradeSystem;
        this.scoreSystem = scoreSystem;
        this.logSystem = logSystem;
        this.watchSystem = watchSystem;
        this.targetSystem = targetSystem;
        this.spawnSystem = spawnSystem;
        this.resultSystem = resultSystem;

        this.collision = new Collision();
        this.random = new Random();

        this.count = 0;

        this.player = null;
        this.watch = null;
    }

    setup() {
        while (this.tanks.length < Config.tank.max) {
            this.spawn();
        }
    }

    run() {
        const cpuCount = this.tanks.filter(tank =>
            tank.get().type === 'cpu'
        ).length;

        if (
            cpuCount < Config.tank.max &&
            this.random.get() < Config.tank.spawn
        ) {
            this.spawn();
        }

        // タンク処理
        for (const tank of this.tanks) {
            tank.run(this.wallManager);

            if (tank instanceof Cpu) {
                if (tank.tank.search <= 0) {
                    tank.setTarget(this.targetSystem.tanks(tank));
                    tank.setObject(this.targetSystem.objects(tank));
                }

                this.bulletManager.add(tank.shot());
            } else {
                if (tank.tank.search <= 0) {
                    tank.setTarget(this.targetSystem.tank(tank));
                }
            }
        }

        // 機体同士の衝突判定
        for (let i = 0; i < this.tanks.length; i++) {
            const tankA = this.tanks[i];
            for (let j = i + 1; j < this.tanks.length; j++) {
                const dataA = tankA.get();
                if (!dataA.active) continue;
                const tankB = this.tanks[j];
                const dataB = tankB.get();
                if (!dataB.active) continue;

                if (this.collision.circleCircle(dataA, dataB)) {
                    if (tankA.hit(dataB)) {
                        tankB.kill(dataA);
                        if (tankA.death(dataB)) {
                            this.objectManager.spawn(dataA);
                        }

                        this.logSystem.tackle(dataB, dataA);
                        this.scoreSystem.set();

                        if (this.watchSystem.watch && dataA.id === this.watchSystem.watch.get().id) {
                            this.watchSystem.changeWatch(tankB);
                            this.logSystem.watch(dataB);
                        }

                        if (dataA.type === 'player') {
                            this.resultSystem.update(dataA);
                            this.watchSystem.changeWatch(tankB);
                            this.logSystem.watch(dataB);
                        }

                        if (dataB.type === 'player') {
                            this.upgradeSystem.set(tankB);
                        }
                    }

                    if (tankB.hit(dataA)) {
                        tankA.kill(dataB);
                        if (tankB.death(dataA)) {
                            this.objectManager.spawn(dataB);
                        }

                        this.logSystem.tackle(dataA, dataB);
                        this.scoreSystem.set();

                        if (this.watchSystem.watch && dataB.id === this.watchSystem.watch.get().id) {
                            this.watchSystem.changeWatch(tankA);
                            this.logSystem.watch(tankA);
                        }

                        if (dataB.type === 'player') {
                            this.resultSystem.update(dataB);
                            this.watchSystem.changeWatch(tankA);
                            this.logSystem.watch(tankA);
                        }

                        if (dataA.type === 'player') {
                            this.upgradeSystem.set(tankA);
                        }
                    }
                }
            }
        }

        // 機体と弾丸の衝突処理
        for (const tank of this.tanks) {
            for (const bullet of this.bulletManager.bullets) {
                const tankData = tank.get();
                if (!tankData.active) continue;
                const bulletData = bullet.get();
                const ownerData = bullet.owner.get();
                if (!bulletData.active) continue;
                if (ownerData.id === tankData.id) continue;
                
                if (this.collision.circleCircle(tankData, bulletData)) {
                    if (bullet.collisions.has(tankData.id)) continue;

                    if (bullet.hit(tankData)) {
                        bullet.death();
                    }

                    if (tank.hit(bulletData)) {
                        bullet.owner.kill(tankData);
                        if (tank.death(ownerData)) {
                            this.objectManager.spawn(tankData);
                        }

                        this.logSystem.kill(ownerData, tankData);
                        this.scoreSystem.set();

                        if (this.watchSystem.watch && tankData.id === this.watchSystem.watch.get().id) {
                            this.watchSystem.changeWatch(bullet.owner);
                            this.logSystem.watch(ownerData);
                        }

                        if (tankData.type === 'player') {
                            this.resultSystem.update(tankData);
                            this.watchSystem.changeWatch(bullet.owner);
                            this.logSystem.watch(ownerData);
                        }

                        if (ownerData.type === 'player') {
                            this.upgradeSystem.set(bullet.owner);
                        }
                    }
                } else {
                    bullet.collisions.delete(tankData.id);
                }
            }
        }

        // 機体とオブジェクトの衝突処理
        for (const tank of this.tanks) {
            const tankData = tank.get();
            if (!tankData.active) continue;
            for (const object of this.objectManager.objects) {
                const objectData = object.get();
                if (!objectData.active) continue;

                if (this.collision.circleCircle(tankData, objectData)) {
                    if (object.hit(tankData)) {
                        tank.kill(objectData);
                        object.death(tankData);

                        this.scoreSystem.set();

                        if (tankData.type === 'player') {
                            this.upgradeSystem.set(tank);
                        }
                    }

                    if (tank.hit(objectData)) {
                        object.kill(tankData);
                        let player;

                        if (tank.death(objectData)) {
                            player = this.objectManager.spawn(tankData);
                        }

                        if (tankData.type === 'player') {
                            this.resultSystem.update(tankData);

                            if (objectData.active) {
                                this.watchSystem.changeWatch(object);
                            } else {
                                this.watchSystem.changeWatch(player);
                            }
                        } else if (this.watchSystem.watch && tankData.id === this.watchSystem.watch.get().id) {
                            if (tankData.target) {
                                if (tankData.target.get().active) {
                                    this.watchSystem.changeWatch(tankData.target);
                                    this.logSystem.watch(tankData.target.get());
                                } else {
                                    if (objectData.active) {
                                        this.watchSystem.changeWatch(object);
                                    } else {
                                        this.watchSystem.changeWatch(player);
                                    }
                                }
                            } else {
                                if (objectData.active) {
                                    this.watchSystem.changeWatch(object);
                                } else {
                                    this.watchSystem.changeWatch(player);
                                }
                            }
                        }

                        this.logSystem.destruction(tankData);
                        this.scoreSystem.set();

                        if (object.shapeIndex === object.shapes.length - 1) {
                            this.logSystem.object(objectData);
                        }
                    }
                }
            }
        }

        // 機体のアップグレード
        for (const tank of this.tanks) {
            const tankData = tank.get();
            if (tankData.type !== "cpu") continue;
            if (tankData.updateToken) this.update(tank);
            if (tankData.upgradeToken) this.upgrade(tank);
        }

        this.remove();

        if (this.player) {
            this.watchSystem.watch = null;
        } else {
            if (this.watchSystem.watch) {
                const watchData = this.watchSystem.watch?.get();

                if (
                    watchData.type === 'player' ||
                    !watchData.active
                ) {
                    const tank = this.watchSystem.setWatch(this.tanks);
                    if (tank) {
                        this.logSystem.watch(tank.get());
                    }
                }
            } else {
                const tank = this.watchSystem.setWatch(this.tanks);
                if (tank) {
                    this.logSystem.watch(tank.get());
                }
            }
        }
    }

    remove() {
        if (this.player && !this.player.get().active) {
            this.player = null;
            this.scoreSystem.set();
        }

        this.tanks = this.tanks.filter(
            tank => tank.get().active
        );

        this.bulletManager.bullets = this.bulletManager.bullets.filter(
            bullet => bullet.get().active
        );

        this.objectManager.objects = this.objectManager.objects.filter(
            object => object.get().active
        );
    }

    draw(view) {
        for (const tank of this.tanks) {
            const tankData = tank.get();
            if (
                tankData.x + tankData.radius < view.left ||
                tankData.x - tankData.radius > view.right ||
                tankData.y + tankData.radius < view.top ||
                tankData.y - tankData.radius > view.bottom
            ) continue;

            tank.draw();
        }
    }

    change(tank) {
        this.tanks = this.tanks.filter(item => item.get().id !== tank.get().id);
        this.tanks.push(tank);
    }

    set(tank) {
        this.player = tank;
    }

    upgrade(tank) {
        const newTank = tank.upgrade();
        if (!newTank) return false;

        this.change(newTank);

        if (this.watchSystem.watch) {
            if (newTank.get().id === this.watchSystem.watch.get().id) {
                this.watchSystem.watch = newTank;
            }
        }

        this.scoreSystem.set();
        this.logSystem.awakening(newTank.get());
    }

    update(tank) {
        if (!tank.update()) return false;
    }

    spawn(name) {
        let position = this.spawnSystem.tank();

        if (Config.debug) {
            if (name) {
                position = {
                    x: Config.map.width / 2 - 100,
                    y: Config.map.height / 2,
                };
            } else {
                position = {
                    x: Config.map.width / 2,
                    y: Config.map.height / 2,
                };
            }
        } else {
            if (!position) return false;
        }

        let tank;

        if (name) {
            tank = new Player(
                this.p,
                new Single({
                    p: this.p,
                    x: position.x,
                    y: position.y,
                    name: name,
                    type: 'player',
                })
            );

            this.player = tank;
            this.upgradeSystem.set(tank);
        } else {
            tank = new Cpu(
                this.p,
                new Single({
                    p: this.p,
                    x: position.x,
                    y: position.y,
                    name: `cpu${this.count}`,
                    type: 'cpu',
                })
            );

            this.count++;
        }

        this.tanks.push(tank);
        this.logSystem.spawn(tank.get());
        this.scoreSystem.set();

        return tank;
    }
}