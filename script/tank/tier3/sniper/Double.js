import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Double extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 20],
            [16, 10],
        ].map(([shot, length ]) => ({
            ...this.gun[0],
            shot: shot,
            length : length,  // 砲身サイズ
            aim    : 7.5, // 拡散角度
            recoil : 0.1 / 2, // 発射反動
            type: 'normal'
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20 / 2, // 弾丸耐久力
                power  : 20 / 2, // 攻撃力
                penetration : 20 / 2, // 弾丸攻撃力
                recoil : 0.1 / 2, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}