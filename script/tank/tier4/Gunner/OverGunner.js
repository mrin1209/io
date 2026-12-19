import Tank from "../../tank.js";

export default class OverGunner extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                aim    : 35, // 拡散角度
                length: 17.5,
                recoil : 0.3, // 発射反動
                type: 'overHeat',
                overHeat: 600,
                shotRate: 2,
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 40, // 弾丸耐久力
                power  : 30, // 攻撃力
                penetration : 40, // 弾丸攻撃力
                recoil : 0.3, // 着弾反動
            }
        ]

        super.setup(param);
    }
}