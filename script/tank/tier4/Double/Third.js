import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Third extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 24],
            [12, 16],
            [24, 8],
        ].map(([shot, length ]) => ({
            ...this.gun[0],
            shot: shot,
            length : length,  // 砲身サイズ
            aim    : 5, // 拡散角度
            recoil : 0.1 / 3, // 発射反動
            type: 'normal'
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20 / 3, // 弾丸耐久力
                power  : 20 / 3, // 攻撃力
                penetration : 20 / 3, // 弾丸攻撃力
                recoil : 0.1 / 3, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}