import Tank from "../../tank.js";

export default class Spike extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            power  : 100,  // 機体攻撃力
            penetration : 100, // 弾丸攻撃力
        }

        this.gun = [
            {
                x: 0,
                y: 0,
                angle: 0,
                count: 16,
                drones: [],
                type: 'spike',
            },
        ]

        super.setup(param);
    }
}