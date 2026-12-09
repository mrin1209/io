import Tank from "../../tank.js";

export default class Gunner extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                aim    : 30, // 拡散角度
                length: 17.5,
                recoil : 0.3, // 発射反動
                type: 'wide',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 30, // 弾丸耐久力
                power  : 30, // 攻撃力
                penetration : 30, // 弾丸攻撃力
                recoil : 0.3, // 着弾反動
            }
        ]

        super.setup(param);
    }
}