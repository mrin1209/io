import Tank from "../tank.js";
import Color from "../../config/color.js";

export default class Sniper extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            zoom   : 0.9, // ズーム率
        }

        this.gun = [
            {
                ...this.gun[0],
                reload : 54, // 連射速度
                aim    : 7.5, // 拡散角度
                length : 20,  // 砲身長さ
                recoil : 0.2, // 発射反動
                type: 'normal',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 6, // 弾丸速度
                armor  : 15, // 弾丸耐久力
                power  : 25, // 攻撃力
                penetration : 15, // 弾丸攻撃力
                duration: 100, // 初速持続時間
                recoil : 0.2, // 着弾反動
            }
        ]

        this.previewColor = Color.green;

        super.setup(param);
    }
}