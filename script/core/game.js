import Config from "../config/config.js";
import Tree from "../draw/tree.js";
import Result from "../system/result.js";
import Camera from "./camera.js";
import Field from "../draw/field.js";
import BulletManager from "../manager/bulletManager.js";
import TankManager from "../manager/tankManager.js";
import ObjectManager from "../manager/objectManager.js";
import WallManager from "../manager/wallManager.js";
import Log from "../system/log.js";
import Upgrade from "../system/upgrade.js";
import Update from "../system/update.js";
import Score from "../system/score.js";
import Map from "../system/map.js";
import Watch from "../core/watch.js";
import Target from "../core/target.js";
import Spawn from "../core/spawn.js";
import Level from "../draw/level.js";
import Health from "../draw/health.js";
import Name from "../draw/name.js";

export default class Game {
    constructor(p) {
        this.p = p;

        this.camera = new Camera(this.p);
        this.field = new Field(this.p);

        this.logSystem = new Log(this.p);
        this.upgradeSystem = new Upgrade(this.p);
        this.updateSystem = new Update(this.p);
        this.scoreSystem = new Score(this.p);
        this.watchSystem = new Watch(this.p);
        this.targetSystem = new Target(this.p)
        this.spawnSystem = new Spawn(this.p)
        this.resultSystem = new Result(this.p)

        this.wallManager = new WallManager(this.p);

        this.bulletManager = new BulletManager(
            this.p,
            this.wallManager,
        );

        this.objectManager = new ObjectManager(
            this.p,
            this.wallManager,
            this.bulletManager,
            this.upgradeSystem,
            this.scoreSystem,
            this.logSystem,
            this.watchSystem,
            this.targetSystem,
            this.spawnSystem,
        );

        this.tankManager = new TankManager(
            this.p,
            this.bulletManager,
            this.objectManager,
            this.wallManager,
            this.upgradeSystem,
            this.scoreSystem,
            this.logSystem,
            this.watchSystem,
            this.targetSystem,
            this.spawnSystem,
            this.resultSystem,
        );

        this.mapSystem = new Map(
            this.p,
            this.wallManager,
            this.tankManager,
            // this.objectManager,
            this.watchSystem
        );

        this.drawLevel = new Level(this.p);
        this.drawHealth = new Health(this.p);
        this.drawName = new Name(this.p);

        this.scoreSystem.tankManager = this.tankManager;

        this.targetSystem.tankManager = this.tankManager;
        this.targetSystem.objectManager = this.objectManager;
        this.targetSystem.wallManager = this.wallManager;

        this.spawnSystem.tankManager = this.tankManager;
        this.spawnSystem.objectManager = this.objectManager;
        this.spawnSystem.wallManager = this.wallManager;

        this.drawTree = new Tree(this.p);

        // this.objectManager.setup();
        // this.tankManager.setup();

        // this.simulation();

        if (Config.debug) {
            if (this.tankManager.spawn('debug')) {
                this.logSystem.error();
            }

        }

        this.setup();
    }

    simulation() {
        const start = performance.now();
        const total = 60 * 60 * 2;

        console.clear();

        for (let i = 0; i < total; i++) {
            this.objectManager.run();
            this.tankManager.run();
            this.bulletManager.run();

            if (i % (total / 10) === 0) {
                console.log(`Loading... ${Math.floor(i / total * 100)}%`);
            }
        }
        console.log("Loading complete!");
        console.log(`Loading time: ${((performance.now() - start) / 1000).toFixed(2)} seconds`);
    }

    setup() {
        const input = document.getElementById("name-input");

        addEventListener("keydown", event => {
            if (this.tankManager.player) return;
            if (event.key !== "Enter") return;
            if (this.tankManager.spawn(input.value.trim())) {
                this.resultSystem.remove();
                input.style.display = "none";
            } else {
                this.logSystem.error();
            }
        });

        this.nameInput = input;
    }

    run() {
        const p = this.p;

        this.objectManager.run();
        this.tankManager.run();
        this.bulletManager.run();

        if (this.tankManager.player) {
            this.nameInput.style.display = "none";
        } else {
            this.nameInput.style.display = "block";
            if (this.resultSystem.player) {
                this.nameInput.value = this.resultSystem.player.name ?? 'player';
            }
        }

        p.push();

        const tank = this.tankManager.player ?? this.watchSystem.watch;
        const view = this.camera.run(tank ? tank.get() : {
            x: Config.map.width / 2,
            y: Config.map.height / 2,
        });

        this.field.draw(view);
        this.wallManager.draw(view);
        this.objectManager.draw(view);
        this.tankManager.draw(view);
        this.bulletManager.draw(view);

        p.pop();

        this.updateSystem.draw(tank);
        this.upgradeSystem.draw(tank);
        this.mapSystem.draw();
        this.scoreSystem.draw();
        this.logSystem.draw();

        this.drawLevel.draw(tank);
        this.drawHealth.draw(tank);
        this.drawName.draw(tank);
        this.drawTree.draw();

        this.resultSystem.draw();
    }

    move(dx, dy) {
        if (!this.tankManager.player) return;

        this.tankManager.player.move(dx, dy, this.wallManager);
    }

    shot(mx, my) {
        if (!this.tankManager.player) return;

        this.bulletManager.add(this.tankManager.player.shot(mx, my));
    }

    upgrade(x, y) {
        const tank = this.tankManager.player;

        if (!tank) return;
        if (!Config.debug && !tank.get().upgradeToken) return;

        const TankClass = this.upgradeSystem.pressed(x, y);
        if (TankClass) {
            if (!tank.upgrade(TankClass)) return;

            this.tankManager.change(tank);
            this.tankManager.set(tank);

            this.logSystem.awakening(tank.get());
            this.upgradeSystem.set(tank);
        }
    }

    update(x, y) {
        const tank = this.tankManager.player;

        if (!tank) return;
        if (!Config.debug && !tank.get().updateToken) return;

        const item = this.updateSystem.pressed(x, y);
        if (item) {
            if (!tank.update(item)) return;
        }
    }

    watch(x, y) {
        if (!Config.debug) return;
        if (this.tankManager.player) return;

        const id = this.scoreSystem.pressed(x, y);
        if (id) {
            const tank = this.tankManager.tanks.find(
                item => item.get().id === id
            );
            if (!tank) return;

            this.watchSystem.changeWatch(tank);
        } else {
            this.watchSystem.clearWatch();
        }
    }

    death() {
        if (!Config.debug) return;

        const tank = this.tankManager.player;

        const object = this.objectManager.spawn(tank.get());
        this.watchSystem.changeWatch(object);
        this.resultSystem.update(tank.get());
        tank.death(this.get());

        if (object.shapeIndex === object.shapes.length - 1) {
            if (!object.lastShape) {
                object.lastShape = true;
                this.logSystem.object(object.get());
            }
        }
    }

    resize() {
        if (this.tankManager.player) {
            this.upgradeSystem.set(this.tankManager.player);
        }
        this.scoreSystem.set();
    }

    setZoom(delta) {
        if (!Config.debug) return;
        if (!this.tankManager.player) return;

        this.tankManager.player.tank.setZoom(delta);
    }

    setMouse(mx, my) {
        if (!this.tankManager.player) return;
        this.tankManager.player.setMouse(mx, my);
    }

    resetMouse() {
        if (!this.tankManager.player) return;
        this.tankManager.player.resetMouse();
    }

    released() {
        this.resetMouse();
    }

    pressed(x, y) {
        this.upgrade(x, y);
        this.update(x, y);
        this.watch(x, y);
    }

    mouseIsPressed(mx, my) {
        this.shot(mx, my);
        this.setMouse(mx, my);
    }

    mouseIsReleased(mx, my) {
        this.shot(mx, my);
    }

    mouseWheel(delta) {
        this.setZoom(delta);
    }

    keyPressed(key) {
        if (key === 'Escape') this.death();
        if (this.p.key === ' ') {
            if (this.tankManager.player) this.drawTree.isVisible = true;
        }
    }

    keyReleased(key) {
        this.move(0, 0);
        if (this.p.key === ' ') {
            this.drawTree.isVisible = false;
        }
    }

    get() {
        return {
            class: 'game',
            active: true,
        }
    }
}