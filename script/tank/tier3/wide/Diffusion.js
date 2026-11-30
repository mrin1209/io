import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Diffusion extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                id: 1,
                aim    : 7.5, // 拡散角度
                length : 20,  // 砲身長さ
                recoil : 0.2, // 発射反動
                type: 'normal',
            },
            {
                ...this.gun[0],
                id: 2,
                shot: 16,
                aim    : 25, // 拡散角度
                length : 10,
                recoil : 0.2, // 発射反動
                type: 'wide',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                speed  : 6, // 弾丸速度
                armor  : 15, // 弾丸耐久力
                power  : 25, // 攻撃力
                penetration : 15, // 弾丸攻撃力
                duration: 100, // 初速持続時間
                recoil : 0.2, // 着弾反動
            },
            {
                ...this.bullet[0],
                id: 2,
                speed  : 3, // 弾丸速度
                power  : 25, // 攻撃力
                recoil : 0.2, // 着弾反動
            }
        ]

        this.previewColor = Color.yellow;

        super.setup(param);
    }
}