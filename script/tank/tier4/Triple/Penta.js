import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Penta extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [15, 24, 10],
            [-15, 24, 10],
            [7.5, 12, 15],
            [-7.5, 12, 15],
            [0, 0, 20],
        ].map(([y, shot, length]) => ({
            ...this.gun[0],
            y: y,
            shot: shot,
            reload : 40, // 連射速度
            length : length, // 砲身長さ
            radius : 7.5, // 砲身太さ
            recoil : 0.1 / 5, // 発射反動
            type: 'normal',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20 / 5, // 弾丸耐久力
                power  : 20 / 5, // 攻撃力
                penetration : 20 / 5, // 弾丸攻撃力
                radius   : 7.5, // 弾丸半径
                recoil : 0.1 / 5, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}