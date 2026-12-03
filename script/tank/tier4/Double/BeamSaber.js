import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class BeamSaber extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            [23, "normal"],
            [46, ""],
            [69, ""],
            [92, ""],
            [115, ""],
            [138, ""],
            [161, ""],
            [184, ""],
            [207, ""],
        ].map(([x, type]) => ({
            ...this.gun[0],
            x: x,
            reload : 0, // 連射速度
            aim    : 0, // 拡散角度
            length : 5,  // 砲身長さ
            radius : 15,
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

        this.previewColor = Color.green;

        super.setup(param);
    }
}