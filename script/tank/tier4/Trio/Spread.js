import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Spread extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [15, 40, 24, 2.5],
            [-15, -40, 24, 2.5],
            [11.25, 30, 18, 10],
            [-11.25, -30, 18, 10],
            [7.5, 20, 12, 15],
            [-7.5, -20, 12, 15],
            [3.75, 10, 6, 17.5],
            [-3.75, -10, 6, 17.5],
            [0, 0, 0, 20],
        ].map(([y, angle, shot, length]) => ({
            ...this.gun[0],
            y: y,
            angle: angle,
            reload: 54,
            shot: shot,
            length : length, // 砲身長さ
            radius : 7.5, // 砲身太さ
            recoil : 0.1 / 2, // 発射反動
            type: 'normal',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20 / 2, // 弾丸耐久力
                power  : 20 / 2, // 攻撃力
                penetration : 20 / 2, // 弾丸攻撃力
                radius   : 7.5, // 弾丸半径
                recoil : 0.1 / 2, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}