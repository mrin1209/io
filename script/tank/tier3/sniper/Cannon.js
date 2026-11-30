import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Cannon extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                reload : 54, // 連射速度
                aim    : 7.5, // 拡散角度
                radius : 15, // 砲身太さ
                recoil : 0.4, // 発射反動
                type: 'normal',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 25, // 弾丸耐久力
                power  : 25, // 攻撃力
                penetration : 25, // 弾丸攻撃力
                radius : 15, // 砲身太さ
                recoil : 0.4, // 着弾反動
            }
        ]

        this.previewColor = Color.green;

        super.setup(param);
    }
}