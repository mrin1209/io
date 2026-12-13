import Tank from "../../tank.js";

export default class Phantom extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            type: 'transparent',
        }

        this.gun = [
            {
                ...this.gun[0],
                reload: 108,
                radius: 7.5,
                length: 10,
                recoil : 0, // 発射反動
                type: 'drone',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20, // 弾丸耐久力
                power  : 20, // 攻撃力
                penetration : 20, // 弾丸攻撃力
                type: 'drone',
            }
        ]

        super.setup(param);
    }
}