import Tank from "../../tank.js";

export default class Spike extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            power  : 100,  // 機体攻撃力
            penetration : 100, // 弾丸攻撃力
            armor  : 200, // 機体体力
            regeneration: 300, // 再生時間
            heal: 0.5, // 再生力
            move : 'smash',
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