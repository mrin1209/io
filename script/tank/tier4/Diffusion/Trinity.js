import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Trinity extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [0, 15, 25, 7.5],
            [12, 30, 17.5, 10],
            [24, 45, 10, 12.5],
        ].map(([shot, aim, length, radius ]) => ({
            ...this.gun[0],
            shot: shot,
            length : length,  // 砲身サイズ
            radius: radius,
            aim    : aim, // 拡散角度
            type: 'wide'
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                power  : 25 / 3, // 攻撃力
                recoil : 0.2, // 着弾反動
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}