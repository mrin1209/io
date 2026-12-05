import Tank from "../../tank.js";

export default class Smash extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            power  : 50,  // 機体攻撃力
            penetration : 50, // 弾丸攻撃力
        }

        this.gun = [
            {
                x: 0,
                y: 0,
                angle: 0,
                length: 3,
                drones: [],
                type: 'smash',
            },
        ]

        super.setup(param);
    }
}