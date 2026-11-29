import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Gatling extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [18.5, 12, 2.5],
            [-18.5, 12, 2.5],
            [13.2, 8, 7.5],
            [-13.2, 8, 7.5],
            [7.9, 4, 12.5],
            [-7.9, 4, 12.5],
            [2.6, 0, 15],
            [-2.6, 0, 15],
        ].map(([y, shot, length]) => ({
            ...this.gun[0],
            y: y,
            shot: shot,
            reload : 16, // 連射速度
            aim    : 20, // 拡散角度
            length : length,  // 砲身サイズ
            radius   : 4, // 砲身太さ
            recoil: 0.1 / 8 / 2, // 発射反動
            type: "normal",
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20 / 8 / 2, // 弾丸耐久力
                power  : 20 / 8 / 2, // 攻撃力
                penetration : 20 / 8 / 2, // 弾丸攻撃力
                radius   : 2, // 弾丸半径
                recoil : 0.1 / 8 / 2, // 着弾反動
            }
        ]

        this.previewColor = Color.yellow;

        super.setup(param);
    }
}