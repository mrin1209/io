import Tank from "../../tank.js";

export default class CrossFire extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                id: 1,
                reload : 72, // 連射速度
                aim    : 5, // 拡散角度
                length : 25,  // 砲身長さ
                recoil : 0.3, // 発射反動
                type: 'normal',
            },
            {
                ...this.gun[0],
                id: 2,
                reload : 36, // 連射速度
                shot: 16,
                aim    : 30, // 拡散角度
                recoil : 0.3, // 発射反動
                type: 'wide',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                speed  : 8, // 弾丸速度
                armor  : 10, // 弾丸耐久力
                power  : 20, // 攻撃力
                penetration : 10, // 弾丸攻撃力
                duration: 75, // 初速持続時間
                recoil : 0.3, // 着弾反動
            },
            {
                ...this.bullet[0],
                id: 2,
                speed  : 4, // 弾丸速度
                power  : 20, // 攻撃力
                recoil : 0.3, // 着弾反動
            }
        ]

        super.setup(param);
    }
}