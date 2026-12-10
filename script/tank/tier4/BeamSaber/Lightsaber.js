import Tank from "../../tank.js";

export default class Lightsaber extends Tank {
    constructor(param) {
        super(param);

        const baseGun = this.gun[0];
        this.gun = [];

        this.gun.push(
            ...[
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
                ...baseGun,
                id: 1,
                x: x,
                reload : 0, // 連射速度
                aim    : 0, // 拡散角度,
                recoil: 0,
                type: type,
            }))
        )

        this.gun.push(
            ...[
                [230],
                [205],
                [180],
                [155],
                [130],
            ].map(([x]) => ({
                ...baseGun,
                id: 2,
                x: 25,
                angle: x,
                reload : 0, // 連射速度
                aim    : 0, // 拡散角度,
                recoil: 0,
            }))
        )

        this.bullet = [
            {
                ...this.bullet[0],
                id: 1,
                speed  : 0, // 弾丸速度
                armor  : 200, // 弾丸耐久力
                power  : 0.5, // 攻撃力
                penetration : 0, // 弾丸攻撃力
                range: 5,
                duration: 0, // 初速持続時間
                recoil: 0,
            },
            {
                ...this.bullet[0],
                id: 2,
                speed  : 0, // 弾丸速度
                armor  : 200, // 弾丸耐久力
                power  : 0, // 攻撃力
                penetration : 200, // 弾丸攻撃力
                range: 2,
                duration: 0, // 初速持続時間
                recoil: 0,
            }
        ]

        super.setup(param);
    }
}