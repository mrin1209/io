import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class QuadTwin extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [10, 0, 0],
            [-10, 0, 16],
            [10, 90, 0],
            [-10, 90, 16],
            [10, 180, 0],
            [-10, 180, 16],
            [10, 270, 0],
            [-10, 270, 16],
        ].map(([y,angle, shot]) => ({
            ...this.gun[0],
            y: y,
            angle: angle,
            shot: shot,
            radius : 7.5, // 砲身太さ
            recoil : 0, // 発射反動
            type: 'normal',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20 / 2, // 弾丸耐久力
                power  : 20 / 2, // 攻撃力
                penetration : 20 / 2, // 弾丸攻撃力
                radius : 7.5, // 砲身太さ
                recoil : 0.1 / 2, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}