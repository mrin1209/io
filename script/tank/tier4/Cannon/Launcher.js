import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Launcher extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                reload : 144, // 連射速度
                aim    : 5, // 拡散角度
                radius : 22.5, // 砲身太さ
                recoil : 0.6, // 発射反動
                type: 'normal',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 100, // 弾丸耐久力
                power  : 40, // 攻撃力
                penetration : 40, // 弾丸攻撃力
                radius : 22.5, // 砲身太さ
                recoil : 0.6, // 着弾反動
            }
        ]

        super.setup(param);
    }
}