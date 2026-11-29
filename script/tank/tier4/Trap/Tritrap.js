import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Tritrap extends Tank {
    constructor(param) {
        super(param);

        this.tank = {
            ...this.tank,
            maxSpeed   : 0, // ズーム率
        }


        this.gun = [
            [0],
            [120],
            [240],
        ].map(([angle]) => ({
            ...this.gun[0],
            angle: angle,
            aim    : 20, // 拡散角度
            length : 20,  // 砲身サイズ
            recoil : 0, // 発射反動
            type: 'trap',
        }));

        this.bullet = [
            {
                ...this.bullet[0],
                speed  : 2, // 弾丸速度
                armor  : 100, // 弾丸耐久力
                power  : 30, // 攻撃力
                penetration : 100, // 弾丸攻撃力
                duration: 15, // 初速持続時間
                deceleration: 2 / 30, // 減速率
                range  : 600, // 消滅時間
                recoil : 0.02, // 着弾反動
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