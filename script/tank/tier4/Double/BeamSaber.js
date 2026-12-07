import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class BeamSaber extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [18, "beamSaber"],
            [41, ""],
            [64, ""],
            [87, ""],
            [110, ""],
            [133, ""],
            [156, ""],
            [179, ""],
            [202, ""],
        ].map(([x, type]) => ({
            ...this.gun[0],
            x: x,
            reload : 0, // 連射速度
            aim    : 0, // 拡散角度,
            recoil: 0,
            type: type,
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 0, // 弾丸速度
                armor  : 200, // 弾丸耐久力
                power  : 0.5, // 攻撃力
                penetration : 0, // 弾丸攻撃力
                range: 5,
                duration: 0, // 初速持続時間
                recoil: 0,
            }
        ]

        super.setup(param);
    }
}