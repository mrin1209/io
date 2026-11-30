import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Burst extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 30],
            [4, 26],
            [8, 22],
            [12, 18],
            [16, 14],
        ].map(([shot, length]) => ({
            ...this.gun[0],
            shot: shot,
            reload: 144,
            length : length,  // 砲身サイズ
            aim    : 2.5, // 拡散角度
            recoil : 0.1, // 発射反動
            type: 'normal'
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                armor  : 20, // 弾丸耐久力
                power  : 20, // 攻撃力
                penetration : 20, // 弾丸攻撃力
                recoil : 0.1, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}