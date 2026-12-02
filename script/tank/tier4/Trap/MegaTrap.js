import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class MegaTrap extends Tank {
    constructor(param) {
        super(param);

        this.gun = [
            {
                ...this.gun[0],
                aim    : 20, // 拡散角度
                reload : 90,
                length : 20,  // 砲身サイズ
                radius: 22.5,
                recoil : 0.2, // 発射反動
                type: 'megaTrap',
            },
        ]

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 2, // 弾丸速度
                armor  : 100, // 弾丸耐久力
                power  : 50, // 攻撃力
                penetration : 500, // 弾丸攻撃力
                duration: 15, // 初速持続時間
                deceleration: 2 / 30, // 減速率
                range  : 1800, // 消滅時間
                radius: 22.5,
                recoil : 0.03, // 着弾反動
                type: 'trap',
            }
        ]

        this.previewColor = Color.green;

        super.setup(param);
    }

    shot(mx, my) {
        return super.shot(mx, my);
    }
}