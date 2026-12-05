import Tank from "../../tank.js";

export default class Landmine extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            power  : 50,  // 機体攻撃力
            penetration : 50, // 弾丸攻撃力
            type: 'transparent',
        }

        this.gun = [
            {
                x: 0,
                y: 0,
                angle: 0,
                length: 6,
                drones: [],
                type: 'landmine',
            },
        ]

        super.setup(param);
    }
}