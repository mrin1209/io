import Tank from "../tank.js";
import Color from "../../config/color.js";

export default class Wide extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                aim    : 25, // 拡散角度
                recoil : 0.2, // 発射反動
                type: 'wide',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                power  : 25, // 攻撃力
                recoil : 0.2, // 着弾反動
            }
        ]

        this.previewColor = Color.yellow;

        super.setup(param);
    }
}