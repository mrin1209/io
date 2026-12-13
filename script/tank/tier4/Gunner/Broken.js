import Tank from "../../tank.js";

export default class Broken extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                aim    : 45, // 拡散角度
                length: 20,
                recoil : 0.4, // 発射反動
                type: 'wide',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 35, // 弾丸耐久力
                power  : 35, // 攻撃力
                penetration : 35, // 弾丸攻撃力
                recoil : 0.4, // 着弾反動
            }
        ]

        super.setup(param);
    }
}