import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Broken extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                aim    : 40, // 拡散角度
                length: 20,
                recoil : 0.4, // 発射反動
                type: 'wide',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                power  : 35, // 攻撃力
                recoil : 0.4, // 着弾反動
            }
        ]

        this.previewColor = Color.yellow;

        super.setup(param);
    }
}