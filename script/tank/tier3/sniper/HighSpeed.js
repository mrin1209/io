import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class HighSpeed extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            zoom   : 0.9, // ズーム率
        }

        this.gun = [
            {
                ...this.gun[0],
                aim    : 7.5, // 拡散角度
                length : 20,  // 砲身長さ
                recoil : 0.2, // 発射反動
                type: 'highSpeed'
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 6, // 弾丸速度
                duration: 100, // 初速持続時間
                recoil : 0.2, // 発射反動
            }
        ]
        this.previewColor = Color.yellow;

        super.setup(param);
    }
}