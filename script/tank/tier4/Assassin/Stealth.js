import Tank from "../../tank.js";
import Color from "../../../config/color.js";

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
                armor  : 10, // 弾丸耐久力
                power  : 30, // 攻撃力
                penetration : 10, // 弾丸攻撃力
                duration: 75, // 初速持続時間
                radius: 7.5,
                recoil : 0.3, // 着弾反動
            }
        ]

        super.setup(param);
    }
}