import Config from "../config/config.js";
import Collision from "../core/collision.js";

export default class Target {
    constructor() {
        this.tankManager = null;
        this.objectManager = null;
        this.wallManager = null;
        this.collision = new Collision();
    }

    tanks(tank) {
        const { x, y, zoom, id } = tank.get();

        const halfWidth = Config.view.width / zoom / 2;
        const halfHeight = Config.view.height / zoom / 2;

        return this.tankManager.tanks
            .filter(target => {
                const data = target.get();

                if (data.id === id) return false;
                if (!data.active) return false;
                if (data.transparent === 0) return false;

                const dx = data.x - x;
                const dy = data.y - y;

                if (
                    Math.abs(dx) > halfWidth ||
                    Math.abs(dy) > halfHeight
                ) return false;

                const line = {
                    x1: x,
                    y1: y,
                    x2: data.x,
                    y2: data.y,
                };

                if (this.wallManager.walls.some(wall =>
                    this.collision.lineRect(line, wall)
                )) return false;

                return true;
            })
            .sort((a, b) => {
                const A = a.get();
                const B = b.get();

                const distanceA = (A.x - x) ** 2 + (A.y - y) ** 2;
                const distanceB = (B.x - x) ** 2 + (B.y - y) ** 2;

                return distanceA - distanceB;
            });
    }

    tank(tank) {
        const { id, x, y, zoom } = tank.get();

        const halfWidth = Config.view.width / zoom / 2;
        const halfHeight = Config.view.height / zoom / 2;

        let nearest = null;
        let minDistance = Infinity;

        for (const target of this.tankManager.tanks) {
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
                nearest = target;
            }
        }

        return nearest;
    }

    // objects(tank) {
    //     const { x, y, zoom, id } = tank.get();
    //
    //     const halfWidth = Config.view.width / zoom / 2;
    //     const halfHeight = Config.view.height / zoom / 2;
    //
    //     return this.objectManager.objects
    //         .filter(target => {
    //             const data = target.get();
    //
    //             if (data.id === id) return false;
    //             if (!data.active) return false;
    //
    //             const dx = data.x - x;
    //             const dy = data.y - y;
    //
    //             if (
    //                 Math.abs(dx) > halfWidth ||
    //                 Math.abs(dy) > halfHeight
    //             ) return false;
    //
    //             const line = {
    //                 x1: x,
    //                 y1: y,
    //                 x2: data.x,
    //                 y2: data.y,
    //             };
    //
    //             if (this.wallManager.walls.some(wall =>
    //                 this.collision.lineRect(line, wall)
    //             )) return false;
    //
    //             return true;
    //         })
    //         .sort((a, b) => {
    //             const A = a.get();
    //             const B = b.get();
    //
    //             return B.totalExp - A.totalExp ||
    //                 ((A.x - x) ** 2 + (A.y - y) ** 2) -
    //                 ((B.x - x) ** 2 + (B.y - y) ** 2);
    //         });
    // }

    // object(object) {
    //     const { id, x, y, zoom } = object.get();
    //
    //     const halfWidth = Config.view.width / zoom / 2;
    //     const halfHeight = Config.view.height / zoom / 2;
    //
    //     let nearest = null;
    //     let minDistance = Infinity;
    //
    //     for (const target of this.objectManager.objects) {
    //         const targetData = target.get();
    //
    //         if (targetData.id === id) continue;
    //         if (!targetData.active) continue;
    //
    //         const dx = targetData.x - x;
    //         const dy = targetData.y - y;
    //
    //         if (Math.abs(dx) > halfWidth) continue;
    //         if (Math.abs(dy) > halfHeight) continue;
    //
    //         const distance = dx * dx + dy * dy;
    //
    //         if (distance < minDistance) {
    //             minDistance = distance;
    //             nearest = targetData;
    //         }
    //     }
    //
    //     return nearest;
    // }
}