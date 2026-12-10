import Tank from "../../tank.js";

export default class Wide extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                aim    : 25, // 拡散角度
                recoil : 0.2, // 発射反動
                type: 'wide',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 25, // 弾丸耐久力
                power  : 25, // 攻撃力
                penetration : 25, // 弾丸攻撃力
                recoil : 0.2, // 着弾反動
            }
        ]

        super.setup(param);
    }
}