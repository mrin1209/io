import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Oneshot extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            zoom   : 0.6, // ズーム率
        }

        this.gun = [
            {
                ...this.gun[0],
                reload : 108, // 連射速度
                aim    : 0, // 拡散角度
                length : 35,  // 砲身長さ
                recoil : 0.5, // 発射反動
                type: 'normal',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 12, // 弾丸速度
                armor  : 1, // 弾丸耐久力
                power  : 40, // 攻撃力
                penetration : 1, // 弾丸攻撃力
                duration: 50, // 初速持続時間
                recoil : 0.5, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}