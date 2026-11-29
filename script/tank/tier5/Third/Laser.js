import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Laser extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 30],
            [8, 24],
            [16, 18],
            [24, 12],
            [32, 6],
        ].map(([shot, length ]) => ({
            ...this.gun[0],
            shot: shot,
            reload : 40, // 連射速度
            length : length,  // 砲身サイズ
            aim    : 2.5, // 拡散角度
            recoil : 0.1 / 5, // 発射反動
            type: 'normal'
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20 / 5, // 弾丸耐久力
                power  : 20 / 5, // 攻撃力
                penetration : 20 / 5, // 弾丸攻撃力
                recoil : 0.1 / 5, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}