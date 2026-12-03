import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Sakura extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [2,  15,   35, 32, 27,  5, 4],
            [2, -15,  -35, 32, 27,  5, 4],
            [2,  10, 22.5, 32, 18, 7.5, 4],
            [2, -10, -22.5, 32, 18, 7.5, 4],
            [2,  5,   15, 32, 9, 10, 4],
            [2,  -5,  -15, 32, 9, 10, 4],
            [1,   0,    0, 32,  0, 20,  10],
        ].map(([id, y, angle, reload, shot, length, radius]) => ({
            ...this.gun[0],
            id: id,
            y: y,
            angle: angle,
            reload: reload,
            shot: shot,
            length : length, // 砲身長さ
            radius: radius,
            recoil : 0.1 / 2, // 発射反動
            type: 'normal',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                armor  : 20, // 弾丸耐久力
                power  : 20, // 攻撃力
                penetration : 20, // 弾丸攻撃力
                radius   : 10, // 弾丸半径
                recoil : 0.1, // 着弾反動
            },
            {
                ...this.bullet[0],
                id: 2,
                armor  : 20 / 4, // 弾丸耐久力
                power  : 20 / 4, // 攻撃力
                penetration : 20 / 4, // 弾丸攻撃力
                radius   : 4, // 弾丸半径
                recoil : 0.1 / 4, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}