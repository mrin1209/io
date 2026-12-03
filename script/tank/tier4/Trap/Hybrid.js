import Tank from "../../tank.js";
import Color from "../../../config/color.js";

export default class Hybrid extends Tank {
    constructor(param) {
        super(param);

        const baseGun = this.gun[0];

        this.gun = [
            [7.5, 0],
            [-7.5, 16],
        ].map(([y, shot]) => ({
            ...baseGun,
            id: 1,
            y: y,
            shot: shot,
            radius : 4, // 砲身太さ
            recoil : 0.1 / 2, // 発射反動
            type: 'normal',
        }));

        this.gun.push(
            {
                ...baseGun,
                id: 2,
                angle: 180,
                aim    : 20, // 拡散角度
                length : 20,  // 砲身サイズ
                recoil : 0, // 発射反動
                type: 'trap',
            },
        );

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                armor  : 20 / 2, // 弾丸耐久力
                power  : 20 / 2, // 攻撃力
                penetration : 20 / 2, // 弾丸攻撃力
                radius : 4, // 砲身太さ
                recoil : 0.1 / 2, // 着弾反動
            },
            {
                ...this.bullet[0],
                id: 2,
                speed  : 2, // 弾丸速度
                armor  : 100, // 弾丸耐久力
                power  : 30, // 攻撃力
                penetration : 100, // 弾丸攻撃力
                duration: 15, // 初速持続時間
                deceleration: 2 / 30, // 減速率
                range  : 1800, // 消滅時間
                recoil : 0.02, // 着弾反動
                type: 'trap',
            }
        ]

        this.previewColor = Color.blue;

        super.setup(param);
    }
}