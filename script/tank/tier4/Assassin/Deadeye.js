import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Deadeye extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            zoom   : 0.7, // ズーム率
        }

        this.gun = [
            {
                ...this.gun[0],
                reload : 90, // 連射速度
                aim    : 2.5, // 拡散角度
                length : 30,  // 砲身長さ
                recoil : 0.4, // 発射反動
                type: 'normal',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 10, // 弾丸速度
                armor  : 5, // 弾丸耐久力
                power  : 35, // 攻撃力
                penetration : 5, // 弾丸攻撃力
                duration: 60, // 初速持続時間
                recoil : 0.4, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}