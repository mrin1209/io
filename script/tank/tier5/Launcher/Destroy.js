import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Destroy extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                reload : 90, // 連射速度
                aim    : 2.5, // 拡散角度
                radius : 25, // 砲身太さ
                recoil : 0.8, // 発射反動
                type: 'normal',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 50, // 弾丸耐久力
                power  : 50, // 攻撃力
                penetration : 50, // 弾丸攻撃力
                radius : 25, // 砲身太さ
                recoil : 0.8, // 着弾反動
            }
        ]

        this.previewColor = Color.green;

        super.setup(param);
    }
}