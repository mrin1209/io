import Tank from "../../tank.js";

export default class Stealth extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            zoom   : 0.8, // ズーム率
            type: 'transparent',
        }

        this.gun = [
            {
                ...this.gun[0],
                reload : 72, // 連射速度
                aim    : 5, // 拡散角度
                length : 25,  // 砲身長さ
                radius: 7.5,
                recoil : 0.3, // 発射反動
                type: 'normal',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 8, // 弾丸速度
                armor  : 30, // 弾丸耐久力
                power  : 40, // 攻撃力
                penetration : 30, // 弾丸攻撃力
                duration: 60, // 初速持続時間
                deceleration: 4 / 30, // 減速率
                range: 120,
                radius: 7.5,
                recoil : 0.3, // 着弾反動
            }
        ]

        super.setup(param);
    }
}