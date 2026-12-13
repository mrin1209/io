import Tank from "../../tank.js";

export default class Diffusion extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                id: 1,
                reload : 54, // 連射速度
                aim    : 7.5, // 拡散角度
                length : 20,  // 砲身長さ
                recoil : 0.2, // 発射反動
                type: 'normal',
            },
            {
                ...this.gun[0],
                id: 2,
                reload : 54, // 連射速度
                shot: 27,
                aim    : 25, // 拡散角度
                length : 10,
                recoil : 0.2, // 発射反動
                type: 'wide',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                speed  : 6, // 弾丸速度
                armor  : 15, // 弾丸耐久力
                power  : 20, // 攻撃力
                penetration : 15, // 弾丸攻撃力
                duration: 100, // 初速持続時間
                recoil : 0.2, // 着弾反動
            },
            {
                ...this.bullet[0],
                id: 2,
                speed  : 3, // 弾丸速度
                power  : 20, // 攻撃力
                recoil : 0.2, // 着弾反動
            }
        ]

        super.setup(param);
    }
}